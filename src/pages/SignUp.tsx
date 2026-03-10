import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { User, Building2, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

type UserType = "candidate" | "corporate" | null;

export default function SignUp() {
  const [userType, setUserType] = useState<UserType>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Account created!",
      description: `Your ${userType} account has been registered successfully.`,
    });
    navigate(userType === "candidate" ? "/candidate-portal" : "/employer-portal");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <div className="container max-w-lg">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="shadow-card">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-bold">Join InclusiveHire</CardTitle>
                  <CardDescription>How would you like to use the platform?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <button
                    onClick={() => { setUserType("candidate"); setStep(2); }}
                    className={`w-full flex items-center gap-4 p-5 rounded-lg border-2 transition-all hover:shadow-card-hover ${
                      userType === "candidate" ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                    }`}
                    aria-label="Sign up as a candidate"
                  >
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <User className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-foreground">I'm a Candidate</p>
                      <p className="text-sm text-muted-foreground">Looking for inclusive job opportunities</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground ml-auto" />
                  </button>

                  <button
                    onClick={() => { setUserType("corporate"); setStep(2); }}
                    className={`w-full flex items-center gap-4 p-5 rounded-lg border-2 transition-all hover:shadow-card-hover ${
                      userType === "corporate" ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                    }`}
                    aria-label="Sign up as a corporate employer"
                  >
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <Building2 className="h-6 w-6 text-accent" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-foreground">I'm a Corporate / Employer</p>
                      <p className="text-sm text-muted-foreground">Hiring talent and building inclusive teams</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground ml-auto" />
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="shadow-card">
                <CardHeader>
                  <button
                    onClick={() => setStep(1)}
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2 w-fit"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <CardTitle className="text-2xl font-bold">
                    {userType === "candidate" ? "Candidate Sign Up" : "Corporate Sign Up"}
                  </CardTitle>
                  <CardDescription>
                    {userType === "candidate"
                      ? "Create your profile and start finding inclusive opportunities"
                      : "Register your company and connect with talented candidates"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {userType === "candidate" ? <CandidateForm /> : <CorporateForm />}

                    <div className="flex items-start gap-2">
                      <Checkbox id="terms" required />
                      <Label htmlFor="terms" className="text-sm leading-snug text-muted-foreground">
                        I agree to the <span className="text-primary underline cursor-pointer">Terms of Service</span> and{" "}
                        <span className="text-primary underline cursor-pointer">Privacy Policy</span>
                      </Label>
                    </div>

                    <Button type="submit" size="lg" className="w-full gap-2">
                      <CheckCircle2 className="h-4 w-4" /> Create Account
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CandidateForm() {
  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input id="firstName" placeholder="John" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input id="lastName" placeholder="Doe" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="john@example.com" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" placeholder="••••••••" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="disability">Disability Type</Label>
        <Select>
          <SelectTrigger id="disability">
            <SelectValue placeholder="Select disability type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="visual">Visual Impairment</SelectItem>
            <SelectItem value="hearing">Hearing Impairment</SelectItem>
            <SelectItem value="mobility">Mobility / Physical</SelectItem>
            <SelectItem value="cognitive">Cognitive / Learning</SelectItem>
            <SelectItem value="speech">Speech Impairment</SelectItem>
            <SelectItem value="chronic">Chronic Illness</SelectItem>
            <SelectItem value="multiple">Multiple Disabilities</SelectItem>
            <SelectItem value="prefer-not">Prefer not to say</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Preferred Accommodations</Label>
        <Textarea placeholder="e.g. Screen reader support, flexible hours, remote work..." className="resize-none" rows={3} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="cv">Upload CV</Label>
        <Input id="cv" type="file" accept=".pdf,.doc,.docx" className="cursor-pointer" />
        <p className="text-xs text-muted-foreground">Accepted formats: PDF, DOC, DOCX (max 10MB)</p>
      </div>
    </>
  );
}

function CorporateForm() {
  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="companyName">Company Name</Label>
        <Input id="companyName" placeholder="Acme Inc." required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="contactFirst">Contact First Name</Label>
          <Input id="contactFirst" placeholder="Jane" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contactLast">Contact Last Name</Label>
          <Input id="contactLast" placeholder="Smith" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="corpEmail">Work Email</Label>
        <Input id="corpEmail" type="email" placeholder="jane@acme.com" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="corpPassword">Password</Label>
        <Input id="corpPassword" type="password" placeholder="••••••••" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="industry">Industry</Label>
        <Select>
          <SelectTrigger id="industry">
            <SelectValue placeholder="Select industry" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="tech">Technology</SelectItem>
            <SelectItem value="healthcare">Healthcare</SelectItem>
            <SelectItem value="finance">Finance</SelectItem>
            <SelectItem value="education">Education</SelectItem>
            <SelectItem value="retail">Retail</SelectItem>
            <SelectItem value="manufacturing">Manufacturing</SelectItem>
            <SelectItem value="government">Government</SelectItem>
            <SelectItem value="nonprofit">Non-Profit</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="companySize">Company Size</Label>
        <Select>
          <SelectTrigger id="companySize">
            <SelectValue placeholder="Select company size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1-10">1–10 employees</SelectItem>
            <SelectItem value="11-50">11–50 employees</SelectItem>
            <SelectItem value="51-200">51–200 employees</SelectItem>
            <SelectItem value="201-500">201–500 employees</SelectItem>
            <SelectItem value="500+">500+ employees</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="corpPhone">Phone Number</Label>
        <Input id="corpPhone" type="tel" placeholder="+1 (555) 000-0000" />
      </div>
    </>
  );
}
