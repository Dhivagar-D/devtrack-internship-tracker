import { Router } from 'express';
import mongoose from 'mongoose';
import Application from '../models/Application.js';

const router = Router();

const allowedStatuses = [
  'Applied',
  'Assessment',
  'Interview',
  'Offered',
  'Rejected'
];

const allowedFields = [
  'company',
  'role',
  'status',
  'appliedDate',
  'location',
  'jobUrl',
  'notes'
];

function pickPayload(body) {
  return Object.fromEntries(
    Object.entries(body).filter(([key]) =>
      allowedFields.includes(key)
    )
  );
}

function validatePayload(body, isPartial = false) {
  const errors = [];

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return ['Request body must be a valid JSON object'];
  }

  if (!isPartial || 'company' in body) {
    if (typeof body.company !== 'string' || !body.company.trim()) {
      errors.push('Company is required and must be a string');
    } else if (body.company.trim().length > 100) {
      errors.push('Company cannot exceed 100 characters');
    }
  }

  if (!isPartial || 'role' in body) {
    if (typeof body.role !== 'string' || !body.role.trim()) {
      errors.push('Role is required and must be a string');
    } else if (body.role.trim().length > 120) {
      errors.push('Role cannot exceed 120 characters');
    }
  }

  if ('status' in body) {
    if (!allowedStatuses.includes(body.status)) {
      errors.push('Invalid application status');
    }
  }

  if (!isPartial || 'appliedDate' in body) {
    if (
      !body.appliedDate ||
      typeof body.appliedDate !== 'string' ||
      Number.isNaN(Date.parse(body.appliedDate))
    ) {
      errors.push('A valid application date is required');
    }
  }

  if ('jobUrl' in body && body.jobUrl !== '') {
    try {
      const url = new URL(body.jobUrl);

      if (!['http:', 'https:'].includes(url.protocol)) {
        errors.push('Job URL must use HTTP or HTTPS');
      }
    } catch {
      errors.push('Please provide a valid job URL');
    }
  }

  if ('location' in body &&
      typeof body.location !== 'string') {
    errors.push('Location must be a string');
  }

  if ('notes' in body &&
      typeof body.notes !== 'string') {
    errors.push('Notes must be a string');
  }

  return errors;
}



router.get('/', async (req, res, next) => {
  try {
    const { status, q } = req.query;

    if (status && (
      typeof status !== 'string' ||
      !allowedStatuses.includes(status)
    )) {
      return res.status(400).json({
        success: false,
        message: 'Invalid application status filter'
      });
    }

    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (q) {
      if (typeof q !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'Search query must be a string'
        });
      }

      if (q.trim()) {
        const regex = new RegExp(
          q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
          'i'
        );

        filter.$or = [
          { company: regex },
          { role: regex }
        ];
      }
    }

    const applications = await Application.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });

  } catch (error) {
    next(error);
  }
});


router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid application ID' });
    const item = await Application.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Application not found' });
    res.json({ success: true, data: item });
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const errors = validatePayload(req.body);

    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: errors.join('. ')
      });
    }

    const payload = pickPayload(req.body);
    const item = await Application.create(payload);

    res.status(201).json({
      success: true,
      message: 'Application created',
      data: item
    });

  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid application ID'
      });
    }

    const errors = validatePayload(req.body, true);

    if (errors.length) {
      return res.status(400).json({
        success: false,
        message: errors.join('. ')
      });
    }

    const payload = pickPayload(req.body);

    const item = await Application.findByIdAndUpdate(
      req.params.id,
      { $set: payload },
      {
        new: true,
        runValidators: true
      }
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Application updated',
      data: item
    });

  } catch (error) {
    next(error);
  }
});
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid application ID' });
    const item = await Application.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Application not found' });
    res.json({ success: true, message: 'Application deleted' });
  } catch (error) { next(error); }
});

export default router;
