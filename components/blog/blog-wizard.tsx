"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BlogFormData, ValidationErrors } from "@/lib/types";
import { validateBlogForm, hasValidationErrors } from "@/lib/validation";
import { saveBlogPost, getCategories } from "@/lib/blog-storage";

const STEPS = [
  {
    id: 1,
    title: "Blog Metadata",
    description: "Basic information about your blog post",
  },
  {
    id: 2,
    title: "Summary & Category",
    description: "Brief summary and categorization",
  },
  { id: 3, title: "Blog Content", description: "Write your blog post content" },
  {
    id: 4,
    title: "Review & Submit",
    description: "Review and publish your post",
  },
];

export function BlogWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<BlogFormData>({
    title: "",
    author: "",
    summary: "",
    category: "",
    content: "",
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [categories] = useState(() => getCategories());

  const updateFormData = (field: keyof BlogFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateCurrentStep = (): boolean => {
    const stepErrors = validateBlogForm(formData, currentStep);
    setErrors(stepErrors);
    return !hasValidationErrors(stepErrors);
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    setErrors({}); // Clear errors when going back
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep()) return;

    setIsSubmitting(true);
    try {
      await saveBlogPost(formData);
      setIsSubmitted(true);
      // Redirect to admin posts page after 2 seconds
      setTimeout(() => {
        router.push("/admin/posts");
      }, 2000);
    } catch (error) {
      console.error("Error saving blog post:", error);
      setErrors({ content: "Failed to save blog post. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-16 w-16 text-secondary mx-auto" />
            <h2 className="text-2xl font-bold text-foreground">
              Blog Post Created Successfully!
            </h2>
            <p className="text-muted-foreground">
              Your blog post "{formData.title}" has been published and is now
              available on your blog.
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => router.push("/admin/posts")}>
                View All Posts
              </Button>
              <Button variant="outline" onClick={() => router.push("/blog")}>
                View Blog
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="mx-auto space-y-6">
      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {STEPS.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors",
                currentStep >= step.id
                  ? "bg-primary border-primary text-primary-foreground"
                  : "border-border text-muted-foreground"
              )}
            >
              {currentStep > step.id ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                step.id
              )}
            </div>
            {index < STEPS.length - 1 && (
              <div
                className={cn(
                  "w-16 h-0.5 mx-2 transition-colors",
                  currentStep > step.id ? "bg-primary" : "bg-border"
                )}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {STEPS[currentStep - 1].title}
          </CardTitle>
          <CardDescription>
            {STEPS[currentStep - 1].description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Blog Metadata */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Blog Title *</Label>
                <Input
                  id="title"
                  placeholder="Enter your blog post title"
                  value={formData.title}
                  onChange={(e) => updateFormData("title", e.target.value)}
                  className={errors.title ? "border-destructive" : ""}
                />
                {errors.title && (
                  <Alert variant="destructive">
                    <AlertDescription>{errors.title}</AlertDescription>
                  </Alert>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="author">Author Name *</Label>
                <Input
                  id="author"
                  placeholder="Enter author name"
                  value={formData.author}
                  onChange={(e) => updateFormData("author", e.target.value)}
                  className={errors.author ? "border-destructive" : ""}
                />
                {errors.author && (
                  <Alert variant="destructive">
                    <AlertDescription>{errors.author}</AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Summary & Category */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="summary">Blog Summary *</Label>
                <Textarea
                  id="summary"
                  placeholder="Write a brief summary or excerpt of your blog post"
                  value={formData.summary}
                  onChange={(e) => updateFormData("summary", e.target.value)}
                  className={cn(
                    "min-h-[100px]",
                    errors.summary ? "border-destructive" : ""
                  )}
                />
                <p className="text-sm text-muted-foreground">
                  {formData.summary.length}/300 characters
                </p>
                {errors.summary && (
                  <Alert variant="destructive">
                    <AlertDescription>{errors.summary}</AlertDescription>
                  </Alert>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Blog Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => updateFormData("category", value)}
                >
                  <SelectTrigger
                    className={errors.category ? "border-destructive" : ""}
                  >
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.name}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && (
                  <Alert variant="destructive">
                    <AlertDescription>{errors.category}</AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Blog Content */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="content">Blog Content *</Label>
                <Textarea
                  id="content"
                  placeholder="Write your blog post content here..."
                  value={formData.content}
                  onChange={(e) => updateFormData("content", e.target.value)}
                  className={cn(
                    "min-h-[300px]",
                    errors.content ? "border-destructive" : ""
                  )}
                />
                <p className="text-sm text-muted-foreground">
                  {formData.content.length} characters (minimum 50 required)
                </p>
                {errors.content && (
                  <Alert variant="destructive">
                    <AlertDescription>{errors.content}</AlertDescription>
                  </Alert>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Review & Submit */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">
                  Review Your Blog Post
                </h3>

                <div className="grid gap-4">
                  <div className="p-4 border border-border rounded-lg">
                    <h4 className="font-medium text-foreground mb-2">Title</h4>
                    <p className="text-muted-foreground">{formData.title}</p>
                  </div>

                  <div className="p-4 border border-border rounded-lg">
                    <h4 className="font-medium text-foreground mb-2">Author</h4>
                    <p className="text-muted-foreground">{formData.author}</p>
                  </div>

                  <div className="p-4 border border-border rounded-lg">
                    <h4 className="font-medium text-foreground mb-2">
                      Category
                    </h4>
                    <p className="text-muted-foreground">{formData.category}</p>
                  </div>

                  <div className="p-4 border border-border rounded-lg">
                    <h4 className="font-medium text-foreground mb-2">
                      Summary
                    </h4>
                    <p className="text-muted-foreground">{formData.summary}</p>
                  </div>

                  <div className="p-4 border border-border rounded-lg">
                    <h4 className="font-medium text-foreground mb-2">
                      Content Preview
                    </h4>
                    <div className="text-muted-foreground max-h-32 overflow-y-auto">
                      {formData.content.substring(0, 200)}
                      {formData.content.length > 200 && "..."}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {formData.content.length} characters total
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
              className="flex items-center gap-2 bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>

            {currentStep < STEPS.length ? (
              <Button onClick={handleNext} className="flex items-center gap-2">
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-2"
              >
                {isSubmitting ? "Publishing..." : "Publish Post"}
                <FileText className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
