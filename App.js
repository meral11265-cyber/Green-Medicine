import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf } from "lucide-react";
import WelcomeScreen from "../components/green-medicine/WelcomeScreen";
import MainDashboard from "../components/green-medicine/MainDashboard";
import StepIndicator from "../components/green-medicine/StepIndicator";
import StepAllergy from "../components/green-medicine/StepAllergy";
import StepProblem from "../components/green-medicine/StepProblem";
import StepSweetener from "../components/green-medicine/StepSweetener";
import StepIdentity from "../components/green-medicine/StepIdentity";
import StepSummary from "../components/green-medicine/StepSummary";
import SuccessScreen from "../components/green-medicine/SuccessScreen";

const initialData = {
  hasAllergy: null,
  allergies: [],
  currentAllergyInput: "",
  parentConsent: false,
  healthProblem: "",
  selectedRecipe: null,
  sweetener: "",
  userType: "",
  fullName: "",
  grade: "",
};

export default function GreenMedicine() {
  const [screen, setScreen] = useState("welcome"); // "welcome" | "dashboard" | "wizard"
  const [step, setStep] = useState(1);
  const [data, setData] = useState(initialData);
  const [submitted, setSubmitted] = useState(false);
  const [recipe, setRecipe] = useState(null);

  const updateData = (updates) => setData((prev) => ({ ...prev, ...updates }));

  const handleSubmit = (recipeResult) => {
    setRecipe(recipeResult);
    setSubmitted(true);
  };

  const handleReset = () => {
    setStep(1);
    setData(initialData);
    setSubmitted(false);
    setRecipe(null);
    setScreen("dashboard");
  };

  if (screen === "welcome") return <WelcomeScreen onStart={() => setScreen("dashboard")} />;

  if (screen === "dashboard") return <MainDashboard onStartWizard={() => setScreen("wizard")} />;

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative max-w-lg mx-auto px-4 py-6 sm:py-10">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <button onClick={() => setScreen("dashboard")} className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-3xl mb-4 hover:bg-primary/15 transition-colors">
            <Leaf className="w-10 h-10 text-primary" />
          </button>
          <h1 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">الطب الأخضر</h1>
          <p className="text-sm text-muted-foreground mt-2">أصالة التراث × سرعة التكنولوجيا</p>
        </motion.div>

        <div className="bg-card rounded-3xl shadow-xl shadow-primary/5 border border-border p-5 sm:p-8">
          {!submitted ? (
            <>
              <StepIndicator currentStep={step} />
              <AnimatePresence mode="wait">
                {step === 1 && <StepAllergy key="allergy" data={data} onChange={updateData} onNext={() => setStep(2)} />}
                {step === 2 && <StepProblem key="problem" data={data} onChange={updateData} onNext={() => setStep(3)} onBack={() => setStep(1)} />}
                {step === 3 && <StepSweetener key="sweetener" data={data} onChange={updateData} onNext={() => setStep(4)} onBack={() => setStep(2)} />}
                {step === 4 && <StepIdentity key="identity" data={data} onChange={updateData} onNext={() => setStep(5)} onBack={() => setStep(3)} />}
                {step === 5 && <StepSummary key="summary" data={data} onBack={() => setStep(4)} onSubmit={handleSubmit} />}
              </AnimatePresence>
            </>
          ) : (
            <SuccessScreen recipe={recipe} onReset={handleReset} />
          )}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          🌿 الطب الأخضر — مشروع مدرسي بإلهام من تراث أجدادنا
        </p>
      </div>
    </div>
  );
}
