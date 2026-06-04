import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateQuote } from "@workspace/api-client-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(6, "Valid phone is required"),
  email: z.string().email("Invalid email address"),
  address: z.string().min(5, "Property address is required"),
  service: z.string({ required_error: "Please select a service" }),
  message: z.string().optional(),
});

export default function QuoteModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [animationPhase, setAnimationPhase] = useState<"idle" | "burst" | "form" | "success">("idle");
  const createQuote = useCreateQuote();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      address: "",
      message: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      setAnimationPhase("burst");
      const t1 = setTimeout(() => setAnimationPhase("form"), 800);
      return () => clearTimeout(t1);
    } else {
      setAnimationPhase("idle");
      form.reset();
      return undefined;
    }
  }, [isOpen, form]);

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    createQuote.mutate({ data }, {
      onSuccess: () => setAnimationPhase("success"),
    });
  };

  if (!isOpen && animationPhase === "idle") return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/95 backdrop-blur-xl"
            onClick={onClose}
          />

          {/* Sunbeam Burst Animation */}
          {animationPhase === "burst" && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 20, opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="w-32 h-32 rounded-full bg-primary blur-3xl"
              />
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 10, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                className="w-32 h-32 rounded-full bg-white blur-2xl absolute"
              />
            </div>
          )}

          {/* Form Modal */}
          {(animationPhase === "form" || animationPhase === "success") && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg mx-4 z-10"
            >
              <div className="bg-card border border-border shadow-2xl rounded-xl overflow-hidden relative">
                
                {/* Decorative accent */}
                <div className="h-2 w-full bg-gradient-to-r from-secondary via-primary to-secondary" />

                <button 
                  onClick={onClose}
                  className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="p-8 md:p-10">
                  {animationPhase === "form" ? (
                    <>
                      <div className="mb-8">
                        <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Let the light in.</h2>
                        <p className="text-muted-foreground">Fill out the details below and Jake will get back to you with a free, no-obligation quote.</p>
                      </div>

                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <FormField
                              control={form.control}
                              name="name"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Full Name</FormLabel>
                                  <FormControl>
                                    <Input placeholder="John Doe" className="bg-background border-border/50 focus-visible:ring-primary h-12" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="phone"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Phone Number</FormLabel>
                                  <FormControl>
                                    <Input placeholder="021 XXX XXXX" className="bg-background border-border/50 focus-visible:ring-primary h-12" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Email Address</FormLabel>
                                <FormControl>
                                  <Input placeholder="john@example.com" type="email" className="bg-background border-border/50 focus-visible:ring-primary h-12" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="address"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Property Address</FormLabel>
                                <FormControl>
                                  <Input placeholder="123 Ocean View Road" className="bg-background border-border/50 focus-visible:ring-primary h-12" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="service"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Type of Service</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger className="bg-background border-border/50 focus:ring-primary h-12">
                                      <SelectValue placeholder="Select service type" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="residential">Residential</SelectItem>
                                    <SelectItem value="commercial">Commercial</SelectItem>
                                    <SelectItem value="highrise">High Rise</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="uppercase text-xs tracking-wider text-muted-foreground">Special Requirements</FormLabel>
                                <FormControl>
                                  <Textarea 
                                    placeholder="Any specific details we should know?" 
                                    className="resize-none bg-background border-border/50 focus-visible:ring-primary min-h-[100px]" 
                                    {...field} 
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <Button type="submit" disabled={createQuote.isPending} className="w-full h-14 text-sm font-bold uppercase tracking-widest mt-4">
                            {createQuote.isPending ? "Submitting..." : "Submit Request"}
                          </Button>
                        </form>
                      </Form>
                    </>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 flex flex-col items-center text-center space-y-6"
                    >
                      <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center relative">
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", damping: 15, delay: 0.2 }}
                          className="w-16 h-16 rounded-full bg-primary flex items-center justify-center"
                        >
                          <Check className="w-8 h-8 text-primary-foreground" />
                        </motion.div>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-[-20px] rounded-full border border-primary/30 border-dashed"
                        />
                      </div>
                      
                      <div className="space-y-3">
                        <h3 className="text-3xl font-serif font-bold text-foreground">Message Sent</h3>
                        <p className="text-muted-foreground max-w-xs mx-auto">
                          Thank you for reaching out. Jake will review your details and be in touch shortly to provide your free quote.
                        </p>
                      </div>

                      <Button onClick={onClose} variant="outline" className="mt-8 uppercase tracking-widest text-xs h-12 px-8">
                        Close
                      </Button>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}