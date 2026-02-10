import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChevronRight, Share2, Award } from "lucide-react";

type Question = {
    id: number;
    text: string;
    options: string[];
};

const questions: Question[] = [
    {
        id: 1,
        text: "What is your primary financial goal?",
        options: ["Wealth Preservation", "Aggressive Growth", "Guaranteed Income", "Retirement Planning"],
    },
    {
        id: 2,
        text: "How much experience do you have with investing?",
        options: ["None", "Beginner", "Intermediate", "Expert"],
    },
    {
        id: 3,
        text: "What is your time horizon?",
        options: ["Less than 1 year", "1-5 years", "5-10 years", "10+ years"],
    },
];

export const QuizFlow = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [isFinished, setIsFinished] = useState(false);

    const handleOptionClick = (option: string) => {
        setAnswers((prev) => ({ ...prev, [questions[currentStep].id]: option }));
        if (currentStep < questions.length - 1) {
            setCurrentStep((prev) => prev + 1);
        } else {
            setIsFinished(true);
        }
    };

    const progress = ((currentStep + 1) / questions.length) * 100;

    if (isFinished) {
        return (
            <Card className="w-full max-w-2xl mx-auto shadow-xl border-2 border-primary/20">
                <CardHeader className="text-center pb-2">
                    <div className="mx-auto w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                        <Award className="w-8 h-8 text-yellow-600" />
                    </div>
                    <CardTitle className="text-3xl font-bold">Quiz Completed!</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-6 pt-6">
                    <p className="text-lg text-muted-foreground">
                        Based on your answers, we have identified the perfect investment strategy for you.
                    </p>
                    <div className="p-6 bg-muted rounded-xl">
                        <h3 className="font-bold text-xl mb-2">Recommended: "Balanced Growth Portfolio"</h3>
                        <p className="text-sm">This strategy balances risk and reward suitable for a {answers[3]} horizon.</p>
                    </div>

                    <Button className="w-full text-lg h-12" size="lg">
                        See Detailed Report <ChevronRight className="ml-2 w-4 h-4" />
                    </Button>
                </CardContent>
                <CardFooter className="justify-center border-t pt-6">
                    <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <Share2 className="mr-2 w-4 h-4" /> Share Result
                    </Button>
                </CardFooter>
            </Card>
        );
    }

    const question = questions[currentStep];

    return (
        <div className="w-full max-w-2xl mx-auto space-y-8">
            <div className="space-y-2">
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                    <span>Question {currentStep + 1} of {questions.length}</span>
                    <span>{Math.round(progress)}% Completed</span>
                </div>
                <Progress value={progress} className="h-2" />
            </div>

            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl text-center">{question.text}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {question.options.map((option, index) => (
                        <Button
                            key={index}
                            variant="outline"
                            className="w-full justify-start text-lg h-14 px-6 hover:border-primary hover:bg-primary/5 transition-all"
                            onClick={() => handleOptionClick(option)}
                        >
                            <div className="w-8 h-8 rounded-full bg-muted border flex items-center justify-center mr-4 font-bold text-sm">
                                {String.fromCharCode(65 + index)}
                            </div>
                            {option}
                        </Button>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
};
