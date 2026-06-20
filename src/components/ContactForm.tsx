"use client";
import { ChevronRight, Loader2, Mail, Send, User } from "lucide-react";
import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/ace-input";
import { Textarea } from "./ui/ace-textarea";
import { cn } from "@/lib/utils";
import { useToast } from "./ui/use-toast";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import { z } from "zod";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof formSchema>, string>>;

const ContactForm = () => {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [errors, setErrors] = React.useState<FieldErrors>({});

  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const result = formSchema.safeParse({ fullName, email, message });
    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FieldErrors;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, message }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      toast({
        title: "Thank you!",
        description: "I'll get back to you as soon as possible.",
        variant: "default",
        className: cn("top-0 mx-auto flex fixed md:top-4 md:right-4"),
      });
      setLoading(false);
      setFullName("");
      setEmail("");
      setMessage("");
      const timer = setTimeout(() => {
        router.push("/");
        clearTimeout(timer);
      }, 1000);
    } catch (err) {
      toast({
        title: "Error",
        description: "Something went wrong! Please try again.",
        className: cn(
          "top-0 w-full flex justify-center fixed md:max-w-7xl md:top-4 md:right-4"
        ),
        variant: "destructive",
      });
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-3xl p-8 border border-border/80 bg-background/50 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
      {/* Background glow effects */}
      <div className="absolute -top-32 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500 pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-colors duration-500 pointer-events-none" />

      <form className="relative z-10 space-y-6" onSubmit={handleSubmit} aria-busy={loading}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LabelInputContainer>
            <Label htmlFor="fullname" className="text-foreground/80 font-medium flex items-center gap-1.5 text-xs uppercase tracking-wider">
              <User className="w-3.5 h-3.5 text-muted-foreground" /> Full Name
            </Label>
            <div className="relative">
              <Input
                id="fullname"
                placeholder="ADIL HUSSAIN"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setErrors((p) => ({ ...p, fullName: undefined }));
                }}
                className={cn(
                  "h-11 px-4 bg-background/30 border border-border/60 hover:border-border/100 focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 rounded-xl",
                  errors.fullName && "border-red-500/80 focus:ring-red-500/10 focus:border-red-500"
                )}
              />
            </div>
            {errors.fullName && <p className="text-xs text-red-500 font-mono mt-1">{errors.fullName}</p>}
          </LabelInputContainer>

          <LabelInputContainer>
            <Label htmlFor="email" className="text-foreground/80 font-medium flex items-center gap-1.5 text-xs uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5 text-muted-foreground" /> Email Address
            </Label>
            <div className="relative">
              <Input
                id="email"
                placeholder="hussainadil981@gmail.com"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((p) => ({ ...p, email: undefined }));
                }}
                className={cn(
                  "h-11 px-4 bg-background/30 border border-border/60 hover:border-border/100 focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 rounded-xl",
                  errors.email && "border-red-500/80 focus:ring-red-500/10 focus:border-red-500"
                )}
              />
            </div>
            {errors.email && <p className="text-xs text-red-500 font-mono mt-1">{errors.email}</p>}
          </LabelInputContainer>
        </div>

        <LabelInputContainer>
          <Label htmlFor="content" className="text-foreground/80 font-medium flex items-center gap-1.5 text-xs uppercase tracking-wider">
            <Send className="w-3.5 h-3.5 text-muted-foreground" /> Your Message
          </Label>
          <Textarea
            placeholder="Hi Adil, let's collaborate on a full-stack project..."
            id="content"
            rows={5}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setErrors((p) => ({ ...p, message: undefined }));
            }}
            className={cn(
              "p-4 bg-background/30 border border-border/60 hover:border-border/100 focus:border-primary focus:ring-4 focus:ring-primary/15 transition-all duration-300 rounded-xl min-h-[120px] resize-none",
              errors.message && "border-red-500/80 focus:ring-red-500/10 focus:border-red-500"
            )}
          />
          {errors.message && <p className="text-xs text-red-500 font-mono mt-1">{errors.message}</p>}
          <p className="text-xs text-muted-foreground mt-1">
            Your message will be sent securely to my inbox. I usually reply within 24 hours.
          </p>
        </LabelInputContainer>

        <Button
          disabled={loading}
          className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/95 transition-all duration-300 rounded-xl font-semibold shadow-lg hover:shadow-primary/20 flex items-center justify-center gap-2 group/btn cursor-pointer"
          type="submit"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};
