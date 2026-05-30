import { z } from "zod";

export const generateZodSchema = (fields: any[]) => {
  const schemaShape: Record<string, any> = {};

  fields.forEach((field) => {
    let fieldSchema: any = z.any();

    switch (field.type) {
      case 'string':
      case 'text':
      case 'textarea':
        fieldSchema = z.string();
        break;
      case 'email':
        fieldSchema = z.string().email();
        break;
      case 'int':
        fieldSchema = z.coerce.number().int();
        break;
      case 'float':
      case 'number':
        fieldSchema = z.coerce.number();
        break;
      case 'boolean':
        fieldSchema = z.boolean();
        break;
      case 'date':
        // using string since input type="date" gives string "YYYY-MM-DD"
        fieldSchema = z.string(); 
        break;
      case 'select':
      case 'relation':
        fieldSchema = z.string();
        break;
      default:
        fieldSchema = z.string();
    }

    if (!field.isRequired) {
      fieldSchema = fieldSchema.optional().nullable();
    }

    schemaShape[field.name] = fieldSchema;
  });

  return z.object(schemaShape);
};
