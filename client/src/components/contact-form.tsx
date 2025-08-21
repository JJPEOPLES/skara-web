import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { contactFormSchema, type ContactFormData } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const sendEmailMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return await response.json();
    },
    onSuccess: (response: { success: boolean; message: string }) => {
      setIsSubmitted(true);
      reset();
      toast({
        title: "Message sent! 🎉",
        description: response.message || "We'll get back to you soon!",
      });
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Failed to send message",
        description: error.message || "Please try again later.",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    sendEmailMutation.mutate(data);
  };

  if (isSubmitted) {
    return (
      <Card className="feature-card border-0">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="font-display text-2xl font-semibold text-stone-900 mb-3">
            Message Sent! 🏛️
          </h3>
          <p className="text-stone-700 mb-6">
            Thanks for reaching out! I've received your message and will get back to you soon.
            Check your email for a confirmation.
          </p>
          <Button
            onClick={() => setIsSubmitted(false)}
            variant="outline"
            className="border-stone-300 text-stone-700 hover:bg-stone-100"
            data-testid="button-send-another"
          >
            Send Another Message
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="feature-card border-0">
      <CardContent className="p-8">
        <div className="mb-6">
          <h3 className="font-display text-2xl font-semibold text-stone-900 mb-3">
            Get in Touch
          </h3>
          <p className="text-stone-600">
            Have questions about skara-js? Want to contribute? Just want to say hi? 
            Send me a message!
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name" className="text-stone-700">
                Name *
              </Label>
              <Input
                id="name"
                {...register("name")}
                className="mt-1"
                placeholder="Your name"
                data-testid="input-name"
              />
              {errors.name && (
                <p className="text-red-600 text-sm mt-1 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.name.message}
                </p>
              )}
            </div>
            
            <div>
              <Label htmlFor="email" className="text-stone-700">
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                {...register("email")}
                className="mt-1"
                placeholder="your.email@example.com"
                data-testid="input-email"
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="subject" className="text-stone-700">
              Subject *
            </Label>
            <Input
              id="subject"
              {...register("subject")}
              className="mt-1"
              placeholder="What's this about?"
              data-testid="input-subject"
            />
            {errors.subject && (
              <p className="text-red-600 text-sm mt-1 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="message" className="text-stone-700">
              Message *
            </Label>
            <Textarea
              id="message"
              {...register("message")}
              className="mt-1 min-h-[120px]"
              placeholder="Tell me more..."
              data-testid="textarea-message"
            />
            {errors.message && (
              <p className="text-red-600 text-sm mt-1 flex items-center">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.message.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={sendEmailMutation.isPending}
            className="bg-stone-900 text-white hover:bg-stone-800 w-full"
            data-testid="button-send-message"
          >
            {sendEmailMutation.isPending ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </>
            )}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-ancient-teal/5 rounded-lg border border-ancient-teal/20">
          <p className="text-stone-600 text-sm">
            💡 <strong>Pro tip:</strong> Mention if you're interested in contributing to skara-js! 
            I love hearing from fellow developers who appreciate ancient simplicity.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}