import { FilterQuery, SortOrder as MongoSortOrder } from 'mongoose';
import { Lead, ILead } from '../models/Lead';
import { ApiError } from '../utils/ApiError';
import { LeadStatus, LeadSource, SortOrder, UserRole } from '../types/enums';

interface LeadInput {
  name: string;
  email: string;
  status?: LeadStatus;
  source: LeadSource;
}

interface LeadQueryParams {
  page?: number;
  limit?: number;
  status?: LeadStatus;
  source?: LeadSource;
  search?: string;
  sort?: SortOrder;
}

interface PaginatedLeads {
  leads: unknown[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

function buildFilter(
  params: LeadQueryParams,
  user: { id: string; role: UserRole }
): FilterQuery<ILead> {
  const filter: FilterQuery<ILead> = {};

  if (user.role === UserRole.SALES) {
    filter.createdBy = user.id;
  }

  if (params.status) {
    filter.status = params.status;
  }

  if (params.source) {
    filter.source = params.source;
  }

  if (params.search) {
    filter.$or = [
      { name: { $regex: params.search, $options: 'i' } },
      { email: { $regex: params.search, $options: 'i' } },
    ];
  }

  return filter;
}

function buildSort(
  sort?: SortOrder
): Record<string, MongoSortOrder> {
  if (sort === SortOrder.OLDEST) {
    return { createdAt: 1 };
  }
  return { createdAt: -1 };
}

export const leadService = {
  async getLeads(
    params: LeadQueryParams,
    user: { id: string; role: UserRole }
  ): Promise<PaginatedLeads> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const filter = buildFilter(params, user);
    const sort = buildSort(params.sort);

    const [leads, total] = await Promise.all([
      Lead.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .populate('createdBy', 'name email')
        .lean(),
      Lead.countDocuments(filter),
    ]);

    return {
      leads,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  async getLeadById(
    leadId: string,
    user: { id: string; role: UserRole }
  ): Promise<unknown> {
    const lead = await Lead.findById(leadId)
      .populate('createdBy', 'name email')
      .lean();

    if (!lead) {
      throw ApiError.notFound('Lead not found');
    }

    // RBAC: sales user can only view their own leads
    const createdById = typeof lead.createdBy === 'object' && lead.createdBy !== null
      ? (lead.createdBy as { _id?: { toString(): string } })._id?.toString()
      : String(lead.createdBy);

    if (user.role === UserRole.SALES && createdById !== user.id) {
      throw ApiError.forbidden('You can only view your own leads');
    }

    return lead;
  },

  async createLead(
    input: LeadInput,
    userId: string
  ): Promise<ILead> {
    const lead = await Lead.create({
      ...input,
      createdBy: userId,
    });

    return lead.populate('createdBy', 'name email');
  },

  async updateLead(
    leadId: string,
    input: Partial<LeadInput>,
    user: { id: string; role: UserRole }
  ): Promise<unknown> {
    const lead = await Lead.findById(leadId);

    if (!lead) {
      throw ApiError.notFound('Lead not found');
    }

    if (
      user.role === UserRole.SALES &&
      lead.createdBy.toString() !== user.id
    ) {
      throw ApiError.forbidden('You can only update your own leads');
    }

    const updatedLead = await Lead.findByIdAndUpdate(leadId, input, {
      new: true,
      runValidators: true,
    }).populate('createdBy', 'name email');

    return updatedLead;
  },

  async deleteLead(leadId: string): Promise<void> {
    const lead = await Lead.findById(leadId);

    if (!lead) {
      throw ApiError.notFound('Lead not found');
    }

    await Lead.findByIdAndDelete(leadId);
  },

  async exportLeadsCSV(
    params: LeadQueryParams,
    user: { id: string; role: UserRole }
  ): Promise<string> {
    const filter = buildFilter(params, user);
    const sort = buildSort(params.sort);

    const leads = await Lead.find(filter)
      .sort(sort)
      .populate('createdBy', 'name email')
      .lean();

    const headers = ['Name', 'Email', 'Status', 'Source', 'Created By', 'Created At'];
    const rows = leads.map((lead) => {
      const createdBy = lead.createdBy as unknown as { name?: string } | null;
      const createdByName = createdBy?.name || 'Unknown';
      return [
        `"${lead.name}"`,
        `"${lead.email}"`,
        `"${lead.status}"`,
        `"${lead.source}"`,
        `"${createdByName}"`,
        `"${new Date(lead.createdAt).toISOString()}"`,
      ].join(',');
    });

    return [headers.join(','), ...rows].join('\n');
  },
};
