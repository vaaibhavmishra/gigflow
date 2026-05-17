import { Request, Response, NextFunction } from 'express';
import { leadService } from '../services/lead.service';
import { sendResponse } from '../utils/ApiResponse';
import { LeadStatus, LeadSource, SortOrder } from '../types/enums';

export const leadController = {
  async getLeads(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const params = {
        page: req.query.page ? parseInt(String(req.query.page), 10) : 1,
        limit: req.query.limit ? parseInt(String(req.query.limit), 10) : 10,
        status: req.query.status ? String(req.query.status) as LeadStatus : undefined,
        source: req.query.source ? String(req.query.source) as LeadSource : undefined,
        search: req.query.search ? String(req.query.search) : undefined,
        sort: req.query.sort ? String(req.query.sort) as SortOrder : undefined,
      };

      const result = await leadService.getLeads(params, req.user!);

      sendResponse({
        res,
        message: 'Leads fetched successfully',
        data: result.leads,
        pagination: result.pagination,
      });
    } catch (error) {
      next(error);
    }
  },

  async getLeadById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const lead = await leadService.getLeadById(String(req.params.id), req.user!);
      sendResponse({
        res,
        message: 'Lead fetched successfully',
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  },

  async createLead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const lead = await leadService.createLead(req.body, req.user!.id);
      sendResponse({
        res,
        statusCode: 201,
        message: 'Lead created successfully',
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  },

  async updateLead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const lead = await leadService.updateLead(String(req.params.id), req.body, req.user!);
      sendResponse({
        res,
        message: 'Lead updated successfully',
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  },

  async deleteLead(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await leadService.deleteLead(String(req.params.id));
      sendResponse({
        res,
        message: 'Lead deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  },

  async exportCSV(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const params = {
        status: req.query.status ? String(req.query.status) as LeadStatus : undefined,
        source: req.query.source ? String(req.query.source) as LeadSource : undefined,
        search: req.query.search ? String(req.query.search) : undefined,
        sort: req.query.sort ? String(req.query.sort) as SortOrder : undefined,
      };

      const csv = await leadService.exportLeadsCSV(params, req.user!);

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=leads.csv');
      res.send(csv);
    } catch (error) {
      next(error);
    }
  },
};
