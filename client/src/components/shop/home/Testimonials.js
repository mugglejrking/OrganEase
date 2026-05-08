import React, { useContext } from "react";
import { useHistory } from "react-router-dom";
import { LayoutContext } from "../index";

const Testimonials = () => {
  const history = useHistory();
  const { data, dispatch } = useContext(LayoutContext);

  const loginModalOpen = () =>
    data.loginSignupModal
      ? dispatch({ type: "loginSignupModalToggle", payload: false })
      : dispatch({ type: "loginSignupModalToggle", payload: true });

  const stories = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Kidney Recipient",
      content: "OrganEase connected me with a donor family during my darkest hour. Today, I am living a full life thanks to their selfless gift and this amazing platform.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80",
      tag: "Recipient Story"
    },
    {
      id: 2,
      name: "David Miller",
      role: "Donor Family",
      content: "Losing a loved one is hard, but knowing their legacy lives on in others brings us immense peace. OrganEase made the process transparent and respectful.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80",
      tag: "Donor Family"
    },
    {
      id: 3,
      name: "Dr. Emily Chen",
      role: "Transplant Surgeon",
      content: "This platform has revolutionized how we coordinate emergency organ needs. It bridges the gap between donors and recipients with unprecedented efficiency.",
      image: "https://images.unsplash.com/photo-1559839734-2b71f1e3c77e?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80",
      tag: "Medical Insight"
    }
  ];

  return (
    <section className="bg-gray-50 py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-yellow-700 tracking-wide uppercase">Impact</h2>
          <p className="mt-2 text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            Success Stories & Testimonials
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Real stories from our community that highlight the life-saving impact of organ donation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {stories.map((story) => (
            <div 
              key={story.id} 
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 p-8 relative flex flex-col"
            >
              <div className="absolute top-0 right-0 -mt-4 mr-8">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200 shadow-sm">
                  {story.tag}
                </span>
              </div>
              
              <div className="flex-grow">
                <svg className="h-10 w-10 text-yellow-200 mb-6" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>
                <p className="text-gray-600 italic text-lg leading-relaxed mb-8">
                  "{story.content}"
                </p>
              </div>

              <div className="flex items-center mt-auto">
                <img 
                  className="h-14 w-14 rounded-full object-cover border-2 border-yellow-100" 
                  src={story.image} 
                  alt={story.name} 
                />
                <div className="ml-4">
                  <h4 className="text-lg font-bold text-gray-900">{story.name}</h4>
                  <p className="text-sm text-yellow-700 font-medium">{story.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-yellow-800 rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-8 md:mb-0 md:max-w-xl">
              <h3 className="text-3xl font-bold text-white mb-4">Ready to write your own story?</h3>
              <p className="text-yellow-100 text-lg">
                Join our community of donors and make a difference that lasts forever. Register today as an organ donor.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={(e) => {
                  if (localStorage.getItem("jwt")) {
                    history.push("/become-a-donor");
                  } else {
                    loginModalOpen();
                  }
                }}
                className="bg-white text-yellow-800 px-8 py-4 rounded-xl font-bold hover:bg-yellow-50 transition-colors shadow-lg"
              >
                Become a Member
              </button>
              <button 
                onClick={(e) => history.push("/contact-us")}
                className="border-2 border-yellow-200 text-white px-8 py-4 rounded-xl font-bold hover:bg-yellow-700 transition-colors"
              >
                Contact Us
              </button>
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-yellow-700 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-yellow-900 rounded-full opacity-40 blur-3xl"></div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
