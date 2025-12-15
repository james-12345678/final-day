import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  Play,
  CheckCircle,
  Clock,
  BookOpen,
  ArrowRight,
  FileText,
  Lock,
} from "lucide-react";

const CourseContent = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [currentLesson, setCurrentLesson] = useState(0);
  const [isCoursePaid, setIsCoursePaid] = useState(false);

  // Check if course is paid for when component mounts
  useEffect(() => {
    if (!courseId) return;

    const paidCoursesData = JSON.parse(localStorage.getItem('paidCourses') || '{}');
    const isPaid = paidCoursesData[courseId] === true;
    const isPersonality = String(courseId).toLowerCase().includes('personality');

    // Check if personality test should be auto-unlocked
    if (isPersonality) {
      const hasAnyPaid = Object.values(paidCoursesData).some(v => v === true);
      setIsCoursePaid(hasAnyPaid || isPaid);
    } else {
      setIsCoursePaid(isPaid);
    }

    // If course is not paid, redirect back to course detail with warning
    if (!isPaid && !isPersonality) {
      const hasAnyPaid = Object.values(paidCoursesData).some(v => v === true);
      if (!isPersonality || !hasAnyPaid) {
        navigate(`/train-your-twin-app/courses/${courseId}`);
      }
    }
  }, [courseId, navigate]);

  // Mock course data
  const courseData = {
    title: courseId === "cs-fundamentals" ? "Computer Science Fundamentals" : 
           courseId === "ai-prompting" ? "AI Prompting & Responsible Use" : "Course Title",
    currentModule: "Data Structures",
    progress: courseId === "cs-fundamentals" ? 45 : 65,
    lessons: [
      {
        id: 1,
        title: "Introduction to Arrays",
        duration: "12 min",
        completed: true,
        content: "Arrays are fundamental data structures that store elements in contiguous memory locations. In this lesson, we'll explore how to create, access, and manipulate arrays effectively."
      },
      {
        id: 2,
        title: "Array Operations",
        duration: "15 min", 
        completed: true,
        content: "Learn essential array operations including insertion, deletion, searching, and sorting. These operations form the foundation of many algorithms."
      },
      {
        id: 3,
        title: "Dynamic Arrays",
        duration: "18 min",
        completed: false,
        content: "Dynamic arrays automatically resize as elements are added or removed. We'll implement a dynamic array and understand its time complexity."
      },
      {
        id: 4,
        title: "Multi-dimensional Arrays",
        duration: "20 min",
        completed: false,
        content: "Explore 2D arrays, matrices, and higher-dimensional arrays. Learn practical applications in image processing and scientific computing."
      }
    ]
  };

  const currentLessonData = courseData.lessons[currentLesson];

  // If course is not paid, show locked message and prevent access
  if (!isCoursePaid) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <Button
          variant="ghost"
          onClick={() => navigate(`/train-your-twin-app/courses`)}
          className="mb-4 text-sm"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </Button>

        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-8 text-center">
            <Lock className="h-16 w-16 text-orange-600 mx-auto mb-4" />
            <h1 className="text-xl font-bold text-orange-900 mb-2">Course Locked</h1>
            <p className="text-orange-800 mb-6">
              This course is locked. Please purchase it to access the content.
            </p>
            <Button
              onClick={() => navigate(`/train-your-twin-app/courses/${courseId}`)}
              className="bg-orange-600 hover:bg-orange-700"
            >
              Unlock Course
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          onClick={() => navigate(`/train-your-twin-app/courses/${courseId}`)}
          className="text-sm"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Course
        </Button>
        <Badge>{courseData.currentModule}</Badge>
      </div>

      {/* Course Progress */}
      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-base font-bold">{courseData.title}</h1>
            <span className="text-xs text-gray-600">{courseData.progress}% Complete</span>
          </div>
          <Progress value={courseData.progress} className="h-2" />
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        {/* Lesson List */}
        <Card>
          <CardContent className="p-4">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Lessons
            </h3>
            <div className="space-y-2">
              {courseData.lessons.map((lesson, index) => (
                <button
                  key={lesson.id}
                  onClick={() => setCurrentLesson(index)}
                  className={`w-full text-left p-2 rounded text-xs transition-colors ${
                    index === currentLesson 
                      ? 'bg-blue-100 border border-blue-300' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {lesson.completed ? (
                      <CheckCircle className="h-3 w-3 text-green-500" />
                    ) : (
                      <div className="w-3 h-3 border border-gray-300 rounded-full" />
                    )}
                    <span className="font-medium">{lesson.title}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 ml-5">
                    <Clock className="h-3 w-3" />
                    <span>{lesson.duration}</span>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Lesson Content */}
        <div className="md:col-span-2">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold">{currentLessonData.title}</h2>
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <Clock className="h-3 w-3" />
                  {currentLessonData.duration}
                </div>
              </div>

              {/* Video Placeholder */}
              <div className="bg-gray-200 rounded-lg aspect-video flex items-center justify-center mb-4">
                <div className="text-center">
                  <Play className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Video Content</p>
                  <p className="text-xs text-gray-500">{currentLessonData.duration}</p>
                </div>
              </div>

              {/* Lesson Content */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Lesson Overview
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  {currentLessonData.content}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                {!currentLessonData.completed && (
                  <Button 
                    size="sm" 
                    className="text-xs"
                    onClick={() => {
                      const updatedLessons = [...courseData.lessons];
                      updatedLessons[currentLesson].completed = true;
                      alert("Lesson completed!");
                    }}
                  >
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Mark Complete
                  </Button>
                )}
                
                {currentLesson < courseData.lessons.length - 1 && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-xs"
                    onClick={() => setCurrentLesson(currentLesson + 1)}
                  >
                    Next Lesson
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CourseContent;
