import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ArrowLeft,
  Clock,
  Users,
  Star,
  PlayCircle,
  CheckCircle,
  DollarSign,
  Lock,
} from "lucide-react";
import PaymentForm from "@/components/PaymentForm";

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const [isCoursePaid, setIsCoursePaid] = useState(false);
  const [isPersonalityTest, setIsPersonalityTest] = useState(false);

  // Check if course is paid for when component mounts
  useEffect(() => {
    if (!courseId) return;

    const paidCoursesData = JSON.parse(localStorage.getItem('paidCourses') || '{}');
    const isPaid = paidCoursesData[courseId] === true;
    const isPersonality = String(courseId).toLowerCase().includes('personality');

    setIsCoursePaid(isPaid);
    setIsPersonalityTest(isPersonality);

    // Check if personality test should be auto-unlocked (user has paid for any course)
    if (isPersonality) {
      const hasAnyPaid = Object.values(paidCoursesData).some(v => v === true);
      setIsCoursePaid(hasAnyPaid || isPaid);
    }
  }, [courseId]);

  // Mock course data based on courseId
  const courseData = {
    id: courseId,
    title: courseId === "cs-fundamentals" ? "Computer Science Fundamentals" : 
           courseId === "ai-prompting" ? "AI Prompting & Responsible Use" :
           "Course Title",
    description: "Brief course overview and objectives.",
    level: "Beginner" as const,
    duration: "8 weeks",
    students: 12847,
    rating: 4.9,
    progress: courseId === "cs-fundamentals" ? 45 : courseId === "ai-prompting" ? 65 : 0,
    price: courseId === "cs-fundamentals" ? 49 : courseId === "ai-prompting" ? 39 : courseId === "personality-test-course" ? 0 : 59,
    modules: [
      "Introduction to Programming",
      "Data Structures", 
      "Algorithms",
      "Software Design Patterns",
      "Project Development"
    ]
  };

  const handleStartContinue = () => {
    // Check if user has paid for this course
    if (!isCoursePaid) {
      setShowPayment(true);
      return;
    }

    if (courseData.progress > 0) {
      navigate(`/train-your-twin-app/courses/${courseId}/content`);
    } else {
      navigate(`/train-your-twin-app/courses/${courseId}/content`);
    }
  };

  const handlePaymentSubmit = () => {
    if (courseData.price > 0 && !selectedPaymentMethod) {
      alert('Please select a payment method');
      return;
    }
    console.log(`Processing enrollment for: ${courseData.title}`, {
      method: selectedPaymentMethod,
      amount: courseData.price
    });
    alert(`${courseData.price > 0 ? 'Payment processed successfully! Course unlocked.' : 'Enrolled successfully!'}`);
    setShowPayment(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate("/train-your-twin-app/courses")}
        className="mb-4 text-sm"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Courses
      </Button>

      {/* Course Info */}
      <Card className={`mb-4 ${!isCoursePaid ? 'border-orange-200 bg-orange-50' : ''}`}>
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-base font-bold">{courseData.title}</h1>
            {!isCoursePaid && (
              <div className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
                <Lock className="h-3 w-3" />
                Locked
              </div>
            )}
          </div>
          <p className="text-xs text-gray-600 mb-3">{courseData.description}</p>

          <div className="flex gap-4 mb-3 text-xs text-gray-600">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {courseData.duration}
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {courseData.students.toLocaleString()}
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              {courseData.rating}
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            <Badge>{courseData.level}</Badge>
            <Badge variant="outline">Computer Science</Badge>
            <Badge variant="outline">Technology & Engineering</Badge>
          </div>

          {/* Progress */}
          {courseData.progress > 0 && isCoursePaid && (
            <div className="mb-4">
              <div className="flex justify-between mb-1 text-xs">
                <span>Course Progress</span>
                <span>{courseData.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${courseData.progress}%` }}
                />
              </div>
            </div>
          )}

          {!isCoursePaid ? (
            <Button
              onClick={() => setShowPayment(true)}
              className="w-full mb-4 bg-orange-600 hover:bg-orange-700"
            >
              <Lock className="h-4 w-4 mr-2" />
              Unlock Course - KSh {courseData.price}
            </Button>
          ) : (
            <Button
              onClick={handleStartContinue}
              className="w-full mb-4"
            >
              <PlayCircle className="h-4 w-4 mr-2" />
              {courseData.progress ? "Continue Course" : "Start Course"}
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Course Modules - Only show if paid */}
      {isCoursePaid && (
        <Card className="mb-4">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3 text-xs">Course Modules</h3>
            <div className="space-y-2">
              {courseData.modules.map((module, index) => (
                <div key={index} className="flex items-center gap-2 text-xs">
                  <div className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">
                    {index + 1}
                  </div>
                  {module}
                  {courseData.progress > 0 && index < Math.floor(courseData.modules.length * courseData.progress / 100) && (
                    <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Locked Message */}
      {!isCoursePaid && (
        <Card className="mb-4 bg-orange-50 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-orange-600" />
              <div>
                <h3 className="font-semibold text-sm text-orange-900">This course is locked</h3>
                <p className="text-xs text-orange-800 mt-1">
                  Purchase this course to unlock all modules and start learning. You'll also get access to the Personality Test course!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Payment */}
      {showPayment && (
        <Card>
          <CardContent className="p-4">
            {courseData.price > 0 ? (
              <>
                <h3 className="font-semibold mb-3 text-xs flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Unlock Course - KSh {courseData.price}
                </h3>
                <PaymentForm
                  courseTitle={courseData.title}
                  amount={courseData.price}
                  courseId={courseId || ''}
                  onCancel={() => setShowPayment(false)}
                />
              </>
            ) : (
              <div className="space-y-3">
                <h3 className="font-semibold text-xs">This course is free</h3>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowPayment(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      setShowPayment(false);
                      navigate(`/train-your-twin-app/courses/${courseId}`);
                    }}
                    className="flex-1"
                  >
                    Enroll for free
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CourseDetail;
