import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ZodType } from 'zod';

export function validateTag(schema: ZodType): RequestHandler {

  return (req: Request, res: Response, next: NextFunction): void => {

    const result = schema.safeParse(req.params);

    if (!result.success) {

      console.log(result.error.issues);

      const message = result.error.issues
        .map(issue => issue.message)
        .join(', ');

      res.status(400).json({ status: 400, message });
      return;
    }

    next();
  };
}