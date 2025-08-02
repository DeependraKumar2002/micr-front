import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FaPlay, FaClock, FaCheck } from 'react-icons/fa';

const courseVideos = {
  'pmp-certification-training': {
    title: "PMP® Certification Training",
    instructor: "John Doe",
    totalVideos: 24,
    totalDuration: "12 hours",
    videos: [
      {
        id: 1,
        title: "Introduction to Project Management",
        description: "Learn the fundamentals of project management and its importance in today's business world.",
        duration: "15:30",
        thumbnail: "https://via.placeholder.com/300x200/1d4ed8/ffffff?text=Video+1",
        videoUrl: "/public/course1.mp4",
        completed: false
      },
      {
        id: 2,
        title: "Project Life Cycle and Processes",
        description: "Understanding the project life cycle and the key processes involved in project management.",
        duration: "22:15",
        thumbnail: "https://via.placeholder.com/300x200/1d4ed8/ffffff?text=Video+2",
        videoUrl: "/public/course2.mp4",
        completed: false
      },
      {
        id: 3,
        title: "Scope Management",
        description: "Learn how to define, plan, and control project scope effectively.",
        duration: "18:45",
        thumbnail: "https://via.placeholder.com/300x200/1d4ed8/ffffff?text=Video+3",
        videoUrl: "/public/course3.mp4",
        completed: false
      },
      {
        id: 4,
        title: "Time Management",
        description: "Master the techniques for effective project scheduling and time management.",
        duration: "25:10",
        thumbnail: "https://via.placeholder.com/300x200/1d4ed8/ffffff?text=Video+4",
        videoUrl: "/public/courses.mp4",
        completed: false
      }
    ]
  },
  'advanced-executive-program-in-cybersecurity': {
    title: "Advanced Executive Program in Cybersecurity",
    instructor: "Dr. Alice Gupta",
    totalVideos: 36,
    totalDuration: "18 hours",
    videos: [
      {
        id: 1,
        title: "Cybersecurity Fundamentals",
        description: "Introduction to cybersecurity concepts and threat landscape.",
        duration: "20:30",
        thumbnail: "https://via.placeholder.com/300x200/059669/ffffff?text=Video+1",
        videoUrl: "/public/course1.mp4",
        completed: false
      },
      {
        id: 2,
        title: "Network Security",
        description: "Understanding network security protocols and best practices.",
        duration: "28:15",
        thumbnail: "https://via.placeholder.com/300x200/059669/ffffff?text=Video+2",
        videoUrl: "/public/course2.mp4",
        completed: false
      },
      {
        id: 3,
        title: "Cryptography and Encryption",
        description: "Learn about cryptographic techniques and encryption methods.",
        duration: "32:45",
        thumbnail: "https://via.placeholder.com/300x200/059669/ffffff?text=Video+3",
        videoUrl: "/public/course3.mp4",
        completed: false
      }
    ]
  },
  'certified-scrummaster-csm': {
    title: "Certified ScrumMaster® (CSM)",
    instructor: "Michael Smith",
    totalVideos: 18,
    totalDuration: "8 hours",
    videos: [
      {
        id: 1,
        title: "Introduction to Scrum",
        description: "Learn the basics of Scrum framework and its principles.",
        duration: "12:30",
        thumbnail: "https://via.placeholder.com/300x200/dc2626/ffffff?text=Video+1",
        videoUrl: "/public/course1.mp4",
        completed: false
      },
      {
        id: 2,
        title: "Scrum Roles and Responsibilities",
        description: "Understanding the roles of Product Owner, Scrum Master, and Development Team.",
        duration: "18:45",
        thumbnail: "https://via.placeholder.com/300x200/dc2626/ffffff?text=Video+2",
        videoUrl: "/public/course2.mp4",
        completed: false
      },
      {
        id: 3,
        title: "Sprint Planning and Execution",
        description: "Learn how to plan and execute sprints effectively.",
        duration: "25:20",
        thumbnail: "https://via.placeholder.com/300x200/dc2626/ffffff?text=Video+3",
        videoUrl: "/public/course3.mp4",
        completed: false
      }
    ]
  }
};

const CourseVideos = () => {
  const { courseSlug } = useParams();
  const [course, setCourse] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [completedVideos, setCompletedVideos] = useState([]);

  useEffect(() => {
    const courseInfo = courseVideos[courseSlug];
    if (courseInfo) {
      setCourse(courseInfo);
      setSelectedVideo(courseInfo.videos[0]);
    }
  }, [courseSlug]);

  const handleVideoSelect = (video) => {
    setSelectedVideo(video);
  };

  const handleVideoComplete = (videoId) => {
    if (!completedVideos.includes(videoId)) {
      setCompletedVideos([...completedVideos, videoId]);
    }
  };

  const getProgressPercentage = () => {
    if (!course) return 0;
    return Math.round((completedVideos.length / course.videos.length) * 100);
  };

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course Not Found</h2>
          <p className="text-gray-600">The course you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
              <p className="text-gray-600">by {course.instructor}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">
                {course.totalVideos} videos • {course.totalDuration}
              </div>
              <div className="text-lg font-semibold text-green-600">
                {getProgressPercentage()}% Complete
              </div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgressPercentage()}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player */}
          <div className="lg:col-span-2">
            {selectedVideo ? (
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="aspect-video bg-black">
                  <video
                    className="w-full h-full object-cover"
                    controls
                    poster={selectedVideo.thumbnail}
                    onEnded={() => handleVideoComplete(selectedVideo.id)}
                  >
                    <source src={selectedVideo.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-2">{selectedVideo.title}</h2>
                  <p className="text-gray-600 mb-4">{selectedVideo.description}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <FaClock className="mr-1" />
                    <span>{selectedVideo.duration}</span>
                    {completedVideos.includes(selectedVideo.id) && (
                      <div className="ml-4 flex items-center text-green-600">
                        <FaCheck className="mr-1" />
                        <span>Completed</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                <div className="text-6xl mb-4">📚</div>
                <h2 className="text-xl font-semibold mb-2">Select a Video</h2>
                <p className="text-gray-600">Choose a video from the list to start learning</p>
              </div>
            )}
          </div>

          {/* Video List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg">
              <div className="p-4 border-b">
                <h3 className="font-semibold">Course Content</h3>
                <p className="text-sm text-gray-600">{course.videos.length} videos</p>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {course.videos.map((video) => (
                  <div
                    key={video.id}
                    onClick={() => handleVideoSelect(video)}
                    className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedVideo?.id === video.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-12 bg-gray-200 rounded overflow-hidden">
                          <img 
                            src={video.thumbnail} 
                            alt={video.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {video.title}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                          {video.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center text-xs text-gray-500">
                            <FaClock className="mr-1" />
                            <span>{video.duration}</span>
                          </div>
                          {completedVideos.includes(video.id) && (
                            <div className="flex items-center text-xs text-green-600">
                              <FaCheck className="mr-1" />
                              <span>Completed</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseVideos; 