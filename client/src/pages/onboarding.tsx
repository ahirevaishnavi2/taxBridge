import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { onboardingSchema, type OnboardingData } from "@shared/schema";
import { generateDID } from "@/lib/did-generator";
import Navbar from "@/components/navbar";
import { Fingerprint, ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [generatedDID, setGeneratedDID] = useState<{ did: string; mti: string } | null>(null);

  const form = useForm<OnboardingData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      username: "",
      password: "",
      homeCountry: "IN",
      panNumber: "",
      aadhaarNumber: "",
      foreignCountry: "DE",
      tinNumber: "",
      workPermitNumber: "",
    },
  });

  const createUserMutation = useMutation({
    mutationFn: async (data: OnboardingData) => {
      const res = await apiRequest("POST", "/api/onboarding", data);
      return res.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Welcome to TaxBridge!",
        description: "Your Migrant Tax Identity has been created successfully.",
      });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create account",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: OnboardingData) => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      // Generate DID preview
      const { did, mti } = generateDID(data.homeCountry, data.foreignCountry);
      setGeneratedDID({ did, mti });
      setStep(3);
    } else {
      createUserMutation.mutate(data);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2" data-testid="text-step1-title">Personal Information</h2>
              <p className="text-muted-foreground" data-testid="text-step1-subtitle">
                Let's start by setting up your basic profile
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First Name</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-first-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last Name</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-last-name" />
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
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} data-testid="input-email" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-username" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} data-testid="input-password" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2" data-testid="text-step2-title">Tax Identity Details</h2>
              <p className="text-muted-foreground" data-testid="text-step2-subtitle">
                Link your home and foreign country tax identities
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-4" data-testid="text-home-country-title">Home Country Details</h3>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="homeCountry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Country</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} data-testid="select-home-country">
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="IN">🇮🇳 India</SelectItem>
                            <SelectItem value="US">🇺🇸 United States</SelectItem>
                            <SelectItem value="GB">🇬🇧 United Kingdom</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="panNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>PAN Number</FormLabel>
                        <FormControl>
                          <Input placeholder="ABCDE1234F" {...field} data-testid="input-pan-number" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="aadhaarNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Aadhaar Number</FormLabel>
                        <FormControl>
                          <Input placeholder="1234 5678 9012" {...field} data-testid="input-aadhaar-number" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-4" data-testid="text-foreign-country-title">Foreign Country Details</h3>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="foreignCountry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Country</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} data-testid="select-foreign-country">
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="DE">🇩🇪 Germany</SelectItem>
                            <SelectItem value="FR">🇫🇷 France</SelectItem>
                            <SelectItem value="SG">🇸🇬 Singapore</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="tinNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>TIN (Tax ID Number)</FormLabel>
                        <FormControl>
                          <Input placeholder="12 345 678 901" {...field} data-testid="input-tin-number" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="workPermitNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Work Permit Number</FormLabel>
                        <FormControl>
                          <Input placeholder="DE-WP-2024-123456" {...field} data-testid="input-work-permit" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <CheckCircle className="h-16 w-16 text-chart-2 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2" data-testid="text-step3-title">Generated Migrant Tax Identity</h2>
              <p className="text-muted-foreground" data-testid="text-step3-subtitle">
                Your unique blockchain identity has been generated
              </p>
            </div>

            <Card className="bg-muted/50 p-6" data-testid="card-generated-did">
              <h4 className="font-semibold mb-4 flex items-center">
                <Fingerprint className="mr-2 h-5 w-5 text-primary" />
                Generated Migrant Tax Identity (MTI)
              </h4>
              <div className="bg-card p-4 rounded-lg border font-mono text-sm">
                <div className="text-muted-foreground mb-1">DID:</div>
                <div className="break-all mb-3" data-testid="text-generated-did">{generatedDID?.did}</div>
                <div className="text-muted-foreground mb-1">MTI:</div>
                <div data-testid="text-generated-mti">{generatedDID?.mti}</div>
              </div>
            </Card>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <h4 className="font-semibold text-primary mb-2">What happens next?</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Your MTI will be registered on the bilateral blockchain network</li>
                <li>• You can start uploading tax receipts immediately</li>
                <li>• Credits will be automatically verified using zero-knowledge proofs</li>
                <li>• Eligible credits will appear in your home country tax filing</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl" data-testid="text-onboarding-title">Create Your Migrant Tax Identity</CardTitle>
              <span className="text-sm text-muted-foreground" data-testid="text-step-indicator">Step {step} of 3</span>
            </div>
            
            {/* Progress indicator */}
            <div className="flex space-x-2 mt-4">
              {[1, 2, 3].map((stepNum) => (
                <div
                  key={stepNum}
                  className={`h-2 flex-1 rounded ${
                    stepNum <= step ? "bg-primary" : "bg-muted"
                  }`}
                  data-testid={`progress-step-${stepNum}`}
                />
              ))}
            </div>
          </CardHeader>
          
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {renderStepContent()}
                
                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => step > 1 ? setStep(step - 1) : setLocation("/")}
                    data-testid="button-back"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    {step > 1 ? "Back" : "Home"}
                  </Button>
                  
                  <Button
                    type="submit"
                    disabled={createUserMutation.isPending}
                    data-testid="button-continue"
                  >
                    {createUserMutation.isPending ? "Creating..." : step === 3 ? "Complete Registration" : "Continue"}
                    {step < 3 && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
