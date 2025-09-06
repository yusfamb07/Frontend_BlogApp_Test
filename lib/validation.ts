import type { BlogFormData } from "./types"

export interface ValidationErrors {
  title?: string
  author?: string
  summary?: string
  category?: string
  content?: string
}

export interface ValidationResult {
  isValid: boolean
  errors: ValidationErrors
}

export const validateBlogForm = (data: Partial<BlogFormData>, step: number): ValidationErrors => {
  const errors: ValidationErrors = {}

  // Step 1: Blog Metadata
  if (step >= 1) {
    if (!data.title?.trim()) {
      errors.title = "Blog title is required"
    } else if (data.title.trim().length < 3) {
      errors.title = "Blog title must be at least 3 characters"
    } else if (data.title.trim().length > 100) {
      errors.title = "Blog title must be less than 100 characters"
    }

    if (!data.author?.trim()) {
      errors.author = "Author name is required"
    } else if (data.author.trim().length < 2) {
      errors.author = "Author name must be at least 2 characters"
    } else if (data.author.trim().length > 50) {
      errors.author = "Author name must be less than 50 characters"
    }
  }

  // Step 2: Blog Summary & Category
  if (step >= 2) {
    if (!data.summary?.trim()) {
      errors.summary = "Blog summary is required"
    } else if (data.summary.trim().length < 10) {
      errors.summary = "Blog summary must be at least 10 characters"
    } else if (data.summary.trim().length > 300) {
      errors.summary = "Blog summary must be less than 300 characters"
    }

    if (!data.category?.trim()) {
      errors.category = "Blog category is required"
    }
  }

  // Step 3: Blog Content
  if (step >= 3) {
    if (!data.content?.trim()) {
      errors.content = "Blog content is required"
    } else if (data.content.trim().length < 50) {
      errors.content = "Blog content must be at least 50 characters"
    }
  }

  return errors
}

export const validateBlogPost = (data: Partial<BlogFormData>): ValidationResult => {
  const errors = validateBlogForm(data, 3) // Validate all steps
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export const hasValidationErrors = (errors: ValidationErrors): boolean => {
  return Object.keys(errors).length > 0
}
