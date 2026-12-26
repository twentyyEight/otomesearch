import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ZodType } from 'zod';

export function validate(schema: ZodType): RequestHandler {

  return (req: Request, res: Response, next: NextFunction): void => {

    const result = schema.safeParse(req.query);

    if (!result.success) {

      console.log(result.error.issues);

      const message = result.error.issues
        .map(issue => issue.message)
        .join(', ');

      res.status(400).json({ status: 400, message });
      return;
    }

    res.locals.queries = result.data;
    next();
  };
}