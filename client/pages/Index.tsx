import { Button } from "@/components/ui/button";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="bg-white shadow-lg h-[124px] flex items-center justify-between px-6 lg:px-20">
        <div className="flex items-center gap-8">
          {/* TCCD Logo */}
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/4f21a61177971512d4415dd8bf0d345671348c27?width=322"
            alt="TCCD Logo"
            className="h-[68px] w-[161px] object-contain"
          />
          {/* Partner/University Logo */}
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/b73bb07444a76c6e658da387a36a124a37341564?width=280"
            alt="University Logo"
            className="h-[55px] w-[140px] object-contain"
          />
        </div>

        <nav className="hidden lg:flex items-center space-x-8">
          <a
            href="#"
            className="font-poppins text-lg font-medium text-black hover:text-[#295E7E] transition-colors"
          >
            Home
          </a>
          <a
            href="#"
            className="font-poppins text-lg font-medium text-black hover:text-[#295E7E] transition-colors"
          >
            Events
          </a>
          <a
            href="#"
            className="font-poppins text-lg font-medium text-black hover:text-[#295E7E] transition-colors"
          >
            Gallery
          </a>
          <a
            href="#"
            className="font-poppins text-lg font-medium text-black hover:text-[#295E7E] transition-colors"
          >
            About Us
          </a>
        </nav>

        <button className="lg:hidden">
          <svg
            width="22"
            height="16"
            viewBox="0 0 22 16"
            fill="none"
            className="stroke-black stroke-[2.5px]"
          >
            <path
              d="M2 2H20M2 8H20M2 14H20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative h-[602px] mx-6 lg:mx-20 mt-6 overflow-hidden rounded-[10px]">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/a67c9db8fd98cd6c9d8ef26f9165f85538207711?width=2566"
          alt="Conference background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(68,105,126,0.78)] via-[rgba(68,105,126,0.5)] to-[rgba(255,255,255,0.25)]"></div>

        <div className="relative z-10 flex flex-col justify-center h-full px-8 lg:px-20">
          <h1 className="font-poppins text-4xl lg:text-6xl font-bold text-white mb-6">
            TCCD EVENTS
          </h1>
          <p className="font-poppins text-lg lg:text-2xl font-bold text-white max-w-4xl leading-[37px] uppercase">
            Discover workshops, job fairs, and networking opportunities to boost
            your academic and career development journey.
          </p>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-16 px-6 lg:px-20">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-12 gap-4">
          <h2 className="font-poppins text-4xl lg:text-5xl font-bold text-[#131313]">
            Upcoming Events
          </h2>
          <div className="hidden lg:flex items-center bg-white border border-black rounded-full px-5 py-3 w-[319px]">
            <span className="text-xs font-semibold text-black uppercase tracking-wide">
              SEARCH
            </span>
            <div className="ml-auto w-6 h-6 flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-black rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Event Card 1 - Robotics Workshop */}
          <div className="bg-white rounded-2xl shadow-[0_2px_4px_0_rgba(155,155,155,0.13)] overflow-hidden">
            <div className="relative">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/b102c3d33c0265b9a73627c7d183c6400622cfaf?width=954"
                alt="Robotics Engineering Workshop"
                className="w-full h-[261px] object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className="bg-[#295E7E] text-white px-4 py-1 rounded-lg text-sm font-bold">
                  Workshop
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 text-sm text-[#808080] mb-4">
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M5.16665 1.66666C5.16665 1.53405 5.11397 1.40687 5.02021 1.3131C4.92644 1.21933 4.79926 1.16666 4.66665 1.16666C4.53404 1.16666 4.40687 1.21933 4.3131 1.3131C4.21933 1.40687 4.16665 1.53405 4.16665 1.66666V2.71999C3.20665 2.79666 2.57732 2.98466 2.11465 3.44799C1.65132 3.91066 1.46332 4.54066 1.38599 5.49999L14.614 5.49999C14.5367 4.53999 14.3487 3.91066 13.8853 3.44799C13.4227 2.98466 12.7927 2.79666 11.8333 2.71932V1.66666C11.8333 1.53405 11.7806 1.40687 11.6869 1.3131C11.5931 1.21933 11.4659 1.16666 11.3333 1.16666C11.2007 1.16666 11.0735 1.21933 10.9798 1.3131C10.886 1.40687 10.8333 1.53405 10.8333 1.66666V2.67532C10.39 2.66666 9.89265 2.66666 9.33332 2.66666L6.66665 2.66666C6.10732 2.66666 5.60999 2.66666 5.16665 2.67532V1.66666Z"
                      fill="#808080"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M1.33337 8C1.33337 7.44067 1.33337 6.94333 1.34204 6.5L14.658 6.5C14.6667 6.94333 14.6667 7.44067 14.6667 8V9.33333C14.6667 11.8473 14.6667 13.1047 13.8854 13.8853C13.104 14.666 11.8474 14.6667 9.33337 14.6667H6.66671C4.15271 14.6667 2.89537 14.6667 2.11471 13.8853C1.33404 13.104 1.33337 11.8473 1.33337 9.33333L1.33337 8Z"
                      fill="#808080"
                    />
                  </svg>
                  <span className="font-inter text-[13px] font-light">
                    August 15,2025
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8.00004 1.33334C7.12456 1.33334 6.25766 1.50578 5.44882 1.84081C4.63998 2.17584 3.90505 2.66691 3.286 3.28596C2.03575 4.53621 1.33337 6.2319 1.33337 8.00001C1.33337 9.76812 2.03575 11.4638 3.286 12.7141C3.90505 13.3331 4.63998 13.8242 5.44882 14.1592C6.25766 14.4942 7.12456 14.6667 8.00004 14.6667C9.76815 14.6667 11.4638 13.9643 12.7141 12.7141C13.9643 11.4638 14.6667 9.76812 14.6667 8.00001C14.6667 7.12453 14.4943 6.25762 14.1592 5.44879C13.8242 4.63995 13.3331 3.90502 12.7141 3.28596C12.095 2.66691 11.3601 2.17584 10.5513 1.84081C9.74243 1.50578 8.87552 1.33334 8.00004 1.33334ZM10.8 10.8L7.33337 8.66668V4.66668H8.33337V8.13334L11.3334 9.93334L10.8 10.8Z"
                      fill="#808080"
                    />
                  </svg>
                  <span className="font-inter text-[13px] font-light">
                    10:00 A.M
                  </span>
                </div>
              </div>
              <h3 className="font-inter text-2xl font-bold text-black mb-3 leading-[35px]">
                Robotics Engineering Workshop
              </h3>
              <p className="text-[#8F8F8F] text-base mb-6 leading-4">
                Learn practical robotics engineering skills with hands-on
                projects guided by industry experts.
              </p>
              <div className="flex justify-between items-center">
                <Button className="bg-[#295E7E] hover:bg-[#295E7E]/90 text-white font-inter font-bold text-base px-4 py-3 rounded-lg h-[37px]">
                  Book Now
                </Button>
                <div className="flex items-center gap-2 text-sm text-black">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 7.5C7.46957 7.5 6.96086 7.28929 6.58579 6.91421C6.21071 6.53914 6 6.03043 6 5.5C6 4.96957 6.21071 4.46086 6.58579 4.08579C6.96086 3.71071 7.46957 3.5 8 3.5C8.53043 3.5 9.03914 3.71071 9.41421 4.08579C9.78929 4.46086 10 4.96957 10 5.5C10 6.03043 9.78929 6.53914 9.41421 6.91421C9.03914 7.28929 8.53043 7.5 8 7.5ZM8 1C6.4087 1 4.88258 1.63214 3.75736 2.75736C2.63214 3.88258 2 5.4087 2 7C2 10.25 8 15 8 15C8 15 14 10.25 14 7C14 5.4087 13.3679 3.88258 12.2426 2.75736C11.1174 1.63214 9.5913 1 8 1Z"
                      fill="#808080"
                    />
                  </svg>
                  <span className="font-inter text-[13px] font-light">
                    Sawy Lecture Room
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Event Card 2 - Job Fair */}
          <div className="bg-white rounded-2xl shadow-[0_2px_4px_0_rgba(155,155,155,0.13)] overflow-hidden">
            <div className="relative">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/0880102ad16a073a6af651e4324b9a268e7d736f?width=962"
                alt="Job Fair Expo 2024"
                className="w-full h-[261px] object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className="bg-[#CD3A38] text-white px-4 py-1 rounded-lg text-sm font-bold">
                  Job Fair
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 text-sm text-[#808080] mb-4">
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M5.16665 1.66666C5.16665 1.53405 5.11397 1.40687 5.02021 1.3131C4.92644 1.21933 4.79926 1.16666 4.66665 1.16666C4.53404 1.16666 4.40687 1.21933 4.3131 1.3131C4.21933 1.40687 4.16665 1.53405 4.16665 1.66666V2.71999C3.20665 2.79666 2.57732 2.98466 2.11465 3.44799C1.65132 3.91066 1.46332 4.54066 1.38599 5.49999L14.614 5.49999C14.5367 4.53999 14.3487 3.91066 13.8853 3.44799C13.4227 2.98466 12.7927 2.79666 11.8333 2.71932V1.66666C11.8333 1.53405 11.7806 1.40687 11.6869 1.3131C11.5931 1.21933 11.4659 1.16666 11.3333 1.16666C11.2007 1.16666 11.0735 1.21933 10.9798 1.3131C10.886 1.40687 10.8333 1.53405 10.8333 1.66666V2.67532C10.39 2.66666 9.89265 2.66666 9.33332 2.66666L6.66665 2.66666C6.10732 2.66666 5.60999 2.66666 5.16665 2.67532V1.66666Z"
                      fill="#808080"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M1.33331 8C1.33331 7.44067 1.33331 6.94333 1.34198 6.5L14.658 6.5C14.6666 6.94333 14.6666 7.44067 14.6666 8V9.33333C14.6666 11.8473 14.6666 13.1047 13.8853 13.8853C13.104 14.666 11.8473 14.6667 9.33331 14.6667H6.66665C4.15265 14.6667 2.89531 14.6667 2.11465 13.8853C1.33398 13.104 1.33331 11.8473 1.33331 9.33333L1.33331 8Z"
                      fill="#808080"
                    />
                  </svg>
                  <span className="font-inter text-[13px] font-light">
                    August 20,2025
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M7.99998 1.33334C7.1245 1.33334 6.25759 1.50578 5.44876 1.84081C4.63992 2.17584 3.90499 2.66691 3.28593 3.28596C2.03569 4.53621 1.33331 6.2319 1.33331 8.00001C1.33331 9.76812 2.03569 11.4638 3.28593 12.7141C3.90499 13.3331 4.63992 13.8242 5.44876 14.1592C6.25759 14.4942 7.1245 14.6667 7.99998 14.6667C9.76809 14.6667 11.4638 13.9643 12.714 12.7141C13.9643 11.4638 14.6666 9.76812 14.6666 8.00001C14.6666 7.12453 14.4942 6.25762 14.1592 5.44879C13.8241 4.63995 13.3331 3.90502 12.714 3.28596C12.095 2.66691 11.36 2.17584 10.5512 1.84081C9.74237 1.50578 8.87546 1.33334 7.99998 1.33334ZM10.8 10.8L7.33331 8.66668V4.66668H8.33331V8.13334L11.3333 9.93334L10.8 10.8Z"
                      fill="#808080"
                    />
                  </svg>
                  <span className="font-inter text-[13px] font-light">
                    11:00 A.M
                  </span>
                </div>
              </div>
              <h3 className="font-inter text-2xl font-bold text-black mb-3 leading-[35px]">
                Job Fair Expo 2024
              </h3>
              <p className="text-[#8F8F8F] text-base mb-6 leading-4">
                Be a part of the most awaited event. Meet experts, find
                opportunities and more
              </p>
              <div className="flex justify-between items-center">
                <Button className="bg-[#295E7E] hover:bg-[#295E7E]/90 text-white font-inter font-bold text-base px-4 py-3 rounded-lg h-[37px]">
                  Book Now
                </Button>
                <div className="flex items-center gap-2 text-sm text-black">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 7.5C7.46957 7.5 6.96086 7.28929 6.58579 6.91421C6.21071 6.53914 6 6.03043 6 5.5C6 4.96957 6.21071 4.46086 6.58579 4.08579C6.96086 3.71071 7.46957 3.5 8 3.5C8.53043 3.5 9.03914 3.71071 9.41421 4.08579C9.78929 4.46086 10 4.96957 10 5.5C10 6.03043 9.78929 6.53914 9.41421 6.91421C9.03914 7.28929 8.53043 7.5 8 7.5ZM8 1C6.4087 1 4.88258 1.63214 3.75736 2.75736C2.63214 3.88258 2 5.4087 2 7C2 10.25 8 15 8 15C8 15 14 10.25 14 7C14 5.4087 13.3679 3.88258 12.2426 2.75736C11.1174 1.63214 9.5913 1 8 1Z"
                      fill="#808080"
                    />
                  </svg>
                  <span className="font-inter text-[13px] font-light">
                    Gym Room
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Event Card 3 - Research Day */}
          <div className="bg-white rounded-2xl shadow-[0_2px_4px_0_rgba(155,155,155,0.13)] overflow-hidden">
            <div className="relative">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/c6a94efae879c69b2b3e91644393f340ce7650fe?width=1380"
                alt="Engineering Research Day"
                className="w-full h-[261px] object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className="bg-[#CD3A38] text-white px-4 py-1 rounded-lg text-sm font-bold">
                  Workshop
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 text-sm text-[#808080] mb-4">
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M5.16665 1.66666C5.16665 1.53405 5.11397 1.40687 5.02021 1.3131C4.92644 1.21933 4.79926 1.16666 4.66665 1.16666C4.53404 1.16666 4.40687 1.21933 4.3131 1.3131C4.21933 1.40687 4.16665 1.53405 4.16665 1.66666V2.71999C3.20665 2.79666 2.57732 2.98466 2.11465 3.44799C1.65132 3.91066 1.46332 4.54066 1.38599 5.49999L14.614 5.49999C14.5367 4.53999 14.3487 3.91066 13.8853 3.44799C13.4227 2.98466 12.7927 2.79666 11.8333 2.71932V1.66666C11.8333 1.53405 11.7806 1.40687 11.6869 1.3131C11.5931 1.21933 11.4659 1.16666 11.3333 1.16666C11.2007 1.16666 11.0735 1.21933 10.9798 1.3131C10.886 1.40687 10.8333 1.53405 10.8333 1.66666V2.67532C10.39 2.66666 9.89265 2.66666 9.33332 2.66666L6.66665 2.66666C6.10732 2.66666 5.60999 2.66666 5.16665 2.67532V1.66666Z"
                      fill="#808080"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M1.33334 8C1.33334 7.44067 1.33334 6.94333 1.34201 6.5L14.658 6.5C14.6667 6.94333 14.6667 7.44067 14.6667 8V9.33333C14.6667 11.8473 14.6667 13.1047 13.8853 13.8853C13.104 14.666 11.8473 14.6667 9.33334 14.6667H6.66668C4.15268 14.6667 2.89534 14.6667 2.11468 13.8853C1.33401 13.104 1.33334 11.8473 1.33334 9.33333L1.33334 8Z"
                      fill="#808080"
                    />
                  </svg>
                  <span className="font-inter text-[13px] font-light">
                    August 20,2025
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8.00001 1.33334C7.12453 1.33334 6.25762 1.50578 5.44879 1.84081C4.63995 2.17584 3.90502 2.66691 3.28596 3.28596C2.03572 4.53621 1.33334 6.2319 1.33334 8.00001C1.33334 9.76812 2.03572 11.4638 3.28596 12.7141C3.90502 13.3331 4.63995 13.8242 5.44879 14.1592C6.25762 14.4942 7.12453 14.6667 8.00001 14.6667C9.76812 14.6667 11.4638 13.9643 12.7141 12.7141C13.9643 11.4638 14.6667 9.76812 14.6667 8.00001C14.6667 7.12453 14.4942 6.25762 14.1592 5.44879C13.8242 4.63995 13.3331 3.90502 12.7141 3.28596C12.095 2.66691 11.3601 2.17584 10.5512 1.84081C9.7424 1.50578 8.87549 1.33334 8.00001 1.33334ZM10.8 10.8L7.33334 8.66668V4.66668H8.33334V8.13334L11.3333 9.93334L10.8 10.8Z"
                      fill="#808080"
                    />
                  </svg>
                  <span className="font-inter text-[13px] font-light">
                    11:00 A.M
                  </span>
                </div>
              </div>
              <h3 className="font-inter text-2xl font-bold text-black mb-3 leading-[35px]">
                Engineering Research Day
              </h3>
              <p className="text-[#8F8F8F] text-base mb-6 leading-4">
                Unleash your innovative skills, show your creativity and do what
                others can't.
              </p>
              <div className="flex justify-between items-center">
                <Button className="bg-[#295E7E] hover:bg-[#295E7E]/90 text-white font-inter font-bold text-base px-4 py-3 rounded-lg h-[37px]">
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 flex items-center justify-center rounded border border-[#DFE3E8] bg-[#919EAB] opacity-50">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15.16 7.41L10.58 12L15.16 16.59L13.75 18L7.75003 12L13.75 6L15.16 7.41Z"
                  fill="#C4CDD5"
                />
              </svg>
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded border-2 border-[#4200FF] bg-white text-[#4200FF] font-bold text-sm">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-[#DFE3E8] bg-white text-[#212B36] font-bold text-sm">
              2
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-[#DFE3E8] bg-white text-[#212B36] font-bold text-sm">
              ...
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-[#DFE3E8] bg-white text-[#212B36] font-bold text-sm">
              9
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-[#DFE3E8] bg-white text-[#212B36] font-bold text-sm">
              10
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded border border-[#DFE3E8] bg-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M8.83997 7.41L13.42 12L8.83997 16.59L10.25 18L16.25 12L10.25 6L8.83997 7.41Z"
                  fill="#C4CDD5"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Event Archives Section */}
      <section className="bg-[#F4F4F4] py-16 px-6 lg:px-20">
        <div className="mb-12">
          <h2 className="font-poppins text-4xl lg:text-5xl font-bold text-[#131313] mb-4 leading-[67px]">
            Event Archives
          </h2>
          <p className="text-[#3E3E3E] text-lg leading-[22px]">
            Explore our past events by category
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Workshops */}
          <div className="bg-[#295E7E] rounded-lg p-8 text-center h-[244px] flex flex-col justify-center">
            <div className="w-24 h-24 bg-[#4C81A2] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg width="77" height="77" viewBox="0 0 77 77" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M38.0091 20.9825C45.3626 20.9825 49.9602 13.0194 46.2834 6.64766C45.4445 5.19459 44.2379 3.98788 42.7849 3.14876C41.332 2.30965 39.6838 1.86767 38.0059 1.86725C30.6524 1.86725 26.0549 9.83354 29.7316 16.2021C30.5705 17.6552 31.7771 18.8619 33.2301 19.701C34.683 20.5401 36.3312 20.9821 38.0091 20.9825Z"
                  fill="white"
                />
              </svg>
            </div>
            <h3 className="font-poppins text-3xl font-bold text-white leading-[30px]">
              Workshops
            </h3>
          </div>

          {/* Job Fair */}
          <div className="bg-[#CD3A38] rounded-lg p-8 text-center h-[244px] flex flex-col justify-center">
            <div className="w-24 h-24 bg-[#EDA6A5] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg width="76" height="76" viewBox="0 0 76 76" fill="none">
                <path
                  d="M53.3995 53.4058L71.25 71.25M7.02051 44.3967C8.47345 47.857 10.5955 50.9964 13.2649 53.6345C15.9344 56.2725 19.0985 58.3574 22.5758 59.7694C26.0531 61.1814 29.7751 61.8926 33.528 61.8624C37.2809 61.8321 40.9909 61.0609 44.4449 59.593C47.899 58.1252 51.0291 55.9895 53.6557 53.3088C56.2822 50.628 58.3534 47.4548 59.7503 43.9715C61.1473 40.4881 61.8424 36.7631 61.796 33.0104C61.7495 29.2576 60.9623 25.551 59.4795 22.1033C56.5016 15.1792 50.9021 9.71665 43.9063 6.91112C36.9106 4.1056 29.0883 4.18557 22.1514 7.13354C15.2145 10.0815 9.72778 15.6574 6.89206 22.641C4.05635 29.6245 4.10253 37.4471 7.02051 44.3967Z"
                  stroke="white"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M33.25 38V52.25M46.626 47.5C45.6594 44.7223 43.852 42.3144 41.4549 40.6104C39.0577 38.9065 36.1895 37.991 33.2484 37.991C30.3073 37.991 27.4392 38.9065 25.042 40.6104C22.6448 42.3144 20.8375 44.7223 19.8708 47.5M23.75 23.75C23.75 26.2696 24.7509 28.6859 26.5325 30.4675C28.3141 32.2491 30.7305 33.25 33.25 33.25C35.7696 33.25 38.1859 32.2491 39.9675 30.4675C41.7491 28.6859 42.75 26.2696 42.75 23.75C42.75 21.2304 41.7491 18.8141 39.9675 17.0325C38.1859 15.2509 35.7696 14.25 33.25 14.25C30.7305 14.25 28.3141 15.2509 26.5325 17.0325C24.7509 18.8141 23.75 21.2304 23.75 23.75Z"
                  stroke="white"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="font-poppins text-3xl font-bold text-white leading-[30px]">
              Job Fair
            </h3>
          </div>

          {/* Research Day */}
          <div className="bg-[#295E7E] rounded-lg p-8 text-center h-[244px] flex flex-col justify-center">
            <div className="w-24 h-24 bg-[#4C81A2] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
                <path
                  d="M40.6818 62.7143V56.619H47.108C46.8617 57.6349 46.7022 58.6508 46.6293 59.6667C46.5564 60.6825 46.5683 61.6984 46.6648 62.7143H40.6818Z"
                  fill="white"
                />
              </svg>
            </div>
            <h3 className="font-poppins text-3xl font-bold text-white leading-[30px]">
              Research Day
            </h3>
          </div>

          {/* Field Trips */}
          <div className="bg-[#CD3A38] rounded-lg p-8 text-center h-[244px] flex flex-col justify-center">
            <div className="w-24 h-24 bg-[#EDA6A5] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                <path
                  d="M48 29.3333H16V16H48M44 45.3333C42.9391 45.3333 41.9217 44.9119 41.1715 44.1618C40.4214 43.4116 40 42.3942 40 41.3333C40 40.2725 40.4214 39.2551 41.1715 38.5049C41.9217 37.7548 42.9391 37.3333 44 37.3333C45.0608 37.3333 46.0782 37.7548 46.8284 38.5049C47.5785 39.2551 48 40.2725 48 41.3333C48 42.3942 47.5785 43.4116 46.8284 44.1618C46.0782 44.9119 45.0608 45.3333 44 45.3333Z"
                  fill="white"
                />
              </svg>
            </div>
            <h3 className="font-poppins text-3xl font-bold text-white leading-[30px]">
              Field Trips
            </h3>
          </div>

          {/* Sessions */}
          <div className="bg-[#295E7E] rounded-lg p-8 text-center h-[244px] flex flex-col justify-center">
            <div className="w-24 h-24 bg-[#4C81A2] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M49.2 26.4762C49.2 25.1093 50.3947 24 51.8667 24H71.0667C74.8981 24 78 26.8843 78 30.4381V54.2095C78 57.7634 74.8981 60.6476 71.0667 60.6476H54C53.2928 60.6476 52.6145 60.3867 52.1144 59.9224C51.6143 59.458 51.3333 58.8282 51.3333 58.1714C51.3333 57.5147 51.6143 56.8849 52.1144 56.4205C52.6145 55.9561 53.2928 55.6952 54 55.6952H71.0667C71.491 55.6952 71.898 55.5387 72.198 55.2601C72.4981 54.9815 72.6667 54.6036 72.6667 54.2095V30.4381C72.6667 30.0441 72.4981 29.6662 72.198 29.3875C71.898 29.1089 71.491 28.9524 71.0667 28.9524H51.8667C51.1594 28.9524 50.4811 28.6915 49.981 28.2271C49.481 27.7627 49.2 27.1329 49.2 26.4762Z"
                  fill="white"
                />
              </svg>
            </div>
            <h3 className="font-poppins text-3xl font-bold text-white leading-[30px]">
              Sessions
            </h3>
          </div>

          {/* Others */}
          <div className="bg-[#CD3A38] rounded-lg p-8 text-center h-[244px] flex flex-col justify-center">
            <div className="w-24 h-24 bg-[#EDA6A5] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg width="59" height="59" viewBox="0 0 59 59" fill="none">
                <path
                  d="M14.75 25.8125C13.772 25.8125 12.8341 26.201 12.1425 26.8925C11.451 27.5841 11.0625 28.522 11.0625 29.5C11.0625 30.478 11.451 31.4159 12.1425 32.1075C12.8341 32.799 13.772 33.1875 14.75 33.1875C15.728 33.1875 16.6659 32.799 17.3575 32.1075C18.049 31.4159 18.4375 30.478 18.4375 29.5C18.4375 28.522 18.049 27.5841 17.3575 26.8925C16.6659 26.201 15.728 25.8125 14.75 25.8125Z"
                  fill="white"
                />
              </svg>
            </div>
            <h3 className="font-poppins text-3xl font-bold text-white leading-[30px]">
              Others
            </h3>
          </div>
        </div>
      </section>

      {/* Annual Engineering Research Day Section */}
      <section className="py-16 px-6 lg:px-20 bg-[rgba(155,155,155,0.13)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-poppins text-4xl lg:text-5xl font-bold text-[#101828] mb-8 leading-[85px]">
              Annual Engineering Research Day
            </h2>
            <p className="font-poppins text-lg text-[#101828] mb-8 leading-[30px]">
              Join us for the most anticipated engineering event of the year!
              Connect with industry leaders, showcase your innovations, and
              explore cutting-edge technologies shaping the future of
              engineering.
            </p>

            <div className="space-y-6 mb-8">
              <div>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-10 h-10 bg-[rgba(41,94,126,0.26)] rounded-full flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M6.45838 2.08337C6.45838 1.91761 6.39253 1.75864 6.27532 1.64143C6.15811 1.52422 5.99914 1.45837 5.83338 1.45837C5.66762 1.45837 5.50865 1.52422 5.39144 1.64143C5.27423 1.75864 5.20838 1.91761 5.20838 2.08337V3.40004C4.00838 3.49587 3.22171 3.73087 2.64338 4.31004C2.06421 4.88837 1.82921 5.67587 1.73254 6.87504L18.2675 6.87504C18.1709 5.67504 17.9359 4.88837 17.3567 4.31004C16.7784 3.73087 15.9909 3.49587 14.7917 3.39921V2.08337C14.7917 1.91761 14.7259 1.75864 14.6087 1.64143C14.4914 1.52422 14.3325 1.45837 14.1667 1.45837C14.001 1.45837 13.842 1.52422 13.7248 1.64143C13.6076 1.75864 13.5417 1.91761 13.5417 2.08337V3.34421C12.9875 3.33337 12.3659 3.33337 11.6667 3.33337H8.33338C7.63421 3.33337 7.01254 3.33337 6.45838 3.34421V2.08337Z"
                        fill="#295E7E"
                      />
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M1.66663 10C1.66663 9.30083 1.66663 8.67917 1.67746 8.125L18.3225 8.125C18.3333 8.67917 18.3333 9.30083 18.3333 10V11.6667C18.3333 14.8092 18.3333 16.3808 17.3566 17.3567C16.38 18.3325 14.8091 18.3333 11.6666 18.3333H8.33329C5.19079 18.3333 3.61913 18.3333 2.64329 17.3567C1.66746 16.38 1.66663 14.8092 1.66663 11.6667L1.66663 10Z"
                        fill="#295E7E"
                      />
                    </svg>
                  </div>
                  <span className="font-inter text-sm font-light text-black">
                    Date & Time
                  </span>
                </div>
                <p className="ml-14 font-inter text-sm font-medium text-black">
                  October 10-12, 2023 • 9:00 AM - 5:00 PM
                </p>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-10 h-10 bg-[rgba(41,94,126,0.26)] rounded-full flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 11.5C11.337 11.5 10.7011 11.2366 10.2322 10.7678C9.76339 10.2989 9.5 9.66304 9.5 9C9.5 8.33696 9.76339 7.70107 10.2322 7.23223C10.7011 6.76339 11.337 6.5 12 6.5C12.663 6.5 13.2989 6.76339 13.7678 7.23223C14.2366 7.70107 14.5 8.33696 14.5 9C14.5 9.3283 14.4353 9.65339 14.3097 9.95671C14.1841 10.26 13.9999 10.5356 13.7678 10.7678C13.5356 10.9999 13.26 11.1841 12.9567 11.3097C12.6534 11.4353 12.3283 11.5 12 11.5ZM12 2C10.1435 2 8.36301 2.7375 7.05025 4.05025C5.7375 5.36301 5 7.14348 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 7.14348 18.2625 5.36301 16.9497 4.05025C15.637 2.7375 13.8565 2 12 2Z"
                        fill="#295E7E"
                      />
                    </svg>
                  </div>
                  <span className="font-inter text-sm font-light text-black">
                    Location
                  </span>
                </div>
                <p className="ml-14 font-inter text-sm font-medium text-black">
                  Cairo University Conference Center
                </p>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-10 h-10 bg-[rgba(41,94,126,0.26)] rounded-full flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M15 14C12.33 14 7 15.33 7 18V20H23V18C23 15.33 17.67 14 15 14ZM6 10V7H4V10H1V12H4V15H6V12H9V10M15 12C16.0609 12 17.0783 11.5786 17.8284 10.8284C18.5786 10.0783 19 9.06087 19 8C19 6.93913 18.5786 5.92172 17.8284 5.17157C17.0783 4.42143 16.0609 4 15 4C13.9391 4 12.9217 4.42143 12.1716 5.17157C11.4214 5.92172 11 6.93913 11 8C11 9.06087 11.4214 10.0783 12.1716 10.8284C12.9217 11.5786 13.9391 12 15 12Z"
                        fill="#295E7E"
                      />
                    </svg>
                  </div>
                  <span className="font-inter text-sm font-light text-black">
                    Registration
                  </span>
                </div>
                <p className="ml-14 font-inter text-sm font-medium text-black">
                  Free for Cairo University Students
                </p>
              </div>
            </div>

            <Button className="bg-[#CD3A38] hover:bg-[#CD3A38]/90 text-white font-poppins text-lg px-12 py-6 rounded-full h-[50px]">
              Register Now
            </Button>
          </div>

          <div className="relative">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/044537a54b31100aa3b3c4d771f799148c9f6d32?width=1272"
              alt="Engineering Research Day"
              className="w-full rounded-lg max-w-[636px] h-auto"
            />
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-[#101828] py-16 px-6 lg:px-20">
        <div className="text-center max-w-5xl mx-auto">
          <h2 className="font-poppins text-3xl font-bold text-white mb-6 leading-[30px]">
            Stay Updated
          </h2>
          <p className="font-poppins text-xl text-white mb-8 leading-[30px] max-w-4xl mx-auto">
            Subscribe to our newsletter to receive notifications about upcoming
            events, workshops, and career opportunities tailored for engineering
            students.
          </p>

          <div className="flex justify-center">
            <div className="flex bg-white rounded-2xl overflow-hidden w-[337px] h-[49px]">
              <input
                type="email"
                placeholder="youremail123@gmail.com"
                className="px-4 py-3 text-[9px] text-[#57656C] bg-white border-none outline-none flex-1 font-poppins"
              />
              <Button className="bg-[#CD3A38] hover:bg-[#CD3A38]/90 text-white font-poppins font-semibold text-[10px] px-6 py-3 rounded-none tracking-[1.6px] w-[122px]">
                SUBSCRIBE
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#101828] py-16 px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/c4bb1523ac2257814c6aa7cee82d21100711b81f?width=332"
              alt="TCCD Logo"
              className="h-16 w-[166px] mb-6 object-contain"
            />
            <div className="mb-6">
              <h3 className="font-poppins text-2xl font-bold text-white mb-2">
                TCCD
              </h3>
              <p className="font-poppins text-xs text-white">
                Technical Career Center for Development
              </p>
            </div>
            <p className="font-roboto text-base text-white leading-[27px] max-w-[336px]">
              Welcome to TCCD – a community where creativity, innovation, and
              collaboration come together. Whether you're a student curious
              about our initiatives or a member looking to contribute, we're
              always excited to connect. Explore our projects, share your ideas,
              and reach out to join us in shaping a brighter future for our
              community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-roboto text-base font-normal text-white mb-6 leading-[35px]">
              Quick Links
            </h4>
            <ul className="space-y-4 font-roboto text-base font-light text-white leading-[35px]">
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-roboto text-base font-normal text-white mb-6 leading-[35px]">
              Services
            </h4>
            <ul className="space-y-4 font-roboto text-base font-light text-white leading-[35px]">
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Workshops
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Job Offers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Field Trips
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-300 transition-colors">
                  Research Day
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-roboto text-base font-normal text-white mb-6 leading-[35px]">
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <svg width="21" height="21" viewBox="0 0 22 22" fill="none">
                  <g clipPath="url(#clip0_3_78)">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M14.8186 20.2689C13.5586 20.2225 9.9877 19.729 6.24795 15.9901C2.50907 12.2504 2.01645 8.68038 1.9692 7.4195C1.8992 5.498 3.37095 3.63163 5.07107 2.90275C5.2758 2.81435 5.5 2.78069 5.72166 2.80508C5.94332 2.82947 6.15484 2.91107 6.33545 3.04188C7.73545 4.06213 8.70145 5.60563 9.53095 6.81925C9.71346 7.08589 9.79149 7.41036 9.75018 7.73082C9.70887 8.05129 9.55111 8.34536 9.30695 8.557L7.59982 9.82488C7.51735 9.88443 7.45929 9.9719 7.43644 10.071C7.41359 10.1702 7.42749 10.2742 7.47557 10.3639C7.86232 11.0665 8.55007 12.113 9.33757 12.9005C10.1259 13.688 11.2214 14.4213 11.9731 14.8518C12.0673 14.9047 12.1782 14.9194 12.283 14.8931C12.3879 14.8667 12.4786 14.8012 12.5366 14.71L13.6478 13.0186C13.8521 12.7472 14.1535 12.5654 14.4889 12.5113C14.8242 12.4571 15.1675 12.5348 15.4468 12.7281C16.6779 13.5804 18.1147 14.5298 19.1664 15.8764C19.3079 16.0583 19.3978 16.2749 19.4269 16.5034C19.456 16.732 19.4232 16.9642 19.3318 17.1758C18.5994 18.8846 16.7462 20.3398 14.8186 20.2689Z"
                      fill="#EDEDED"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_3_78">
                      <rect
                        width="21"
                        height="21"
                        fill="white"
                        transform="translate(0.335938 0.902832)"
                      />
                    </clipPath>
                  </defs>
                </svg>
                <span className="font-roboto text-base font-light text-white">
                  0123456789
                </span>
              </div>
              <div className="flex items-center gap-4">
                <svg width="18" height="18" viewBox="0 0 19 20" fill="none">
                  <path
                    d="M15.7289 6.72073L9.5716 10.569L3.41432 6.72073V5.18141L9.5716 9.02971L15.7289 5.18141M15.7289 3.64209H3.41432C2.56 3.64209 1.875 4.32709 1.875 5.18141V14.4173C1.875 14.8256 2.03718 15.2171 2.32586 15.5058C2.61453 15.7945 3.00607 15.9567 3.41432 15.9567H15.7289C16.1371 15.9567 16.5287 15.7945 16.8173 15.5058C17.106 15.2171 17.2682 14.8256 17.2682 14.4173V5.18141C17.2682 4.77316 17.106 4.38162 16.8173 4.09295C16.5287 3.80427 16.1371 3.64209 15.7289 3.64209Z"
                    fill="#EDEDED"
                  />
                </svg>
                <span className="font-roboto text-base font-light text-white">
                  tccd@cu.edu.eg
                </span>
              </div>
              <div className="flex items-center gap-4">
                <svg width="24" height="27" viewBox="0 0 24 27" fill="none">
                  <g clipPath="url(#clip0_3_91)">
                    <path
                      d="M7.98873 15.0484H10.5142L11.5244 10.8153H7.98873V8.69873C7.98873 7.6087 7.98873 6.58216 10.0091 6.58216H11.5244V3.02633C11.195 2.98083 9.95151 2.87817 8.63828 2.87817C5.89564 2.87817 3.94802 4.63175 3.94802 7.8521V10.8153H0.91748V15.0484H3.94802V24.0438H7.98873V15.0484Z"
                      fill="#EDEDED"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_3_91">
                      <rect
                        width="22.6728"
                        height="25.3988"
                        fill="white"
                        transform="translate(0.5 0.761719)"
                      />
                    </clipPath>
                  </defs>
                </svg>
                <svg width="27" height="21" viewBox="0 0 27 21" fill="none">
                  <path
                    d="M9.31049 19.5526C17.1527 19.5526 21.4426 13.0547 21.4426 7.42954C21.4426 7.24771 21.4426 7.06328 21.4348 6.88145C22.27 6.27684 22.9908 5.52829 23.5635 4.67089C22.7834 5.01488 21.9566 5.24159 21.1101 5.34367C22.0018 4.81069 22.6696 3.97209 22.9895 2.98375C22.1517 3.48005 21.2348 3.82845 20.2789 4.01369C19.6362 3.32926 18.7858 2.87584 17.8593 2.72367C16.9329 2.5715 15.9821 2.72908 15.1542 3.17199C14.3264 3.6149 13.6677 4.31843 13.2802 5.1736C12.8927 6.02877 12.798 6.98786 13.0108 7.90231C11.3155 7.8173 9.65703 7.3769 8.14292 6.60966C6.62882 5.84243 5.29289 4.7655 4.22179 3.44872C3.67803 4.38786 3.51209 5.49874 3.75766 6.55579C4.00322 7.61284 4.64189 8.53681 5.54397 9.14006C4.86799 9.1171 4.20688 8.93558 3.61395 8.61015V8.6686C3.61511 9.65242 3.95593 10.6057 4.57879 11.3672C5.20165 12.1287 6.06835 12.6519 7.03239 12.8481C6.66647 12.9489 6.28848 12.9992 5.90893 12.9975C5.64136 12.9983 5.37432 12.9735 5.11147 12.9235C5.38394 13.7704 5.91448 14.5108 6.62879 15.0411C7.34309 15.5715 8.20539 15.8651 9.09489 15.8808C7.58381 17.0677 5.71723 17.7114 3.79578 17.7083C3.45721 17.7097 3.11887 17.6902 2.78271 17.6498C4.73288 18.8931 6.99771 19.5533 9.31049 19.5526Z"
                    fill="#EDEDED"
                  />
                </svg>
                <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
                  <path
                    d="M13.528 2.8794C14.2577 2.8766 14.9875 2.88394 15.717 2.9014L15.911 2.9084C16.135 2.9164 16.356 2.9264 16.623 2.9384C17.687 2.9884 18.413 3.1564 19.05 3.4034C19.71 3.6574 20.266 4.0014 20.822 4.5574C21.3304 5.05701 21.7238 5.66135 21.975 6.3284C22.222 6.9654 22.39 7.6924 22.44 8.7564C22.452 9.0224 22.462 9.2444 22.47 9.4684L22.476 9.6624C22.4938 10.3916 22.5014 11.121 22.499 11.8504L22.5 12.5964V13.9064C22.5025 14.6361 22.4948 15.3659 22.477 16.0954L22.471 16.2894C22.463 16.5134 22.453 16.7344 22.441 17.0014C22.391 18.0654 22.221 18.7914 21.975 19.4284C21.7246 20.0962 21.3311 20.701 20.822 21.2004C20.322 21.7087 19.7173 22.1022 19.05 22.3534C18.413 22.6004 17.687 22.7684 16.623 22.8184C16.356 22.8304 16.135 22.8404 15.911 22.8484L15.717 22.8544C14.9875 22.8722 14.2577 22.8798 13.528 22.8774L12.782 22.8784H11.473C10.7433 22.8809 10.0135 22.8732 9.284 22.8554L9.09 22.8494C8.85261 22.8408 8.61527 22.8308 8.378 22.8194C7.314 22.7694 6.588 22.5994 5.95 22.3534C5.28268 22.1027 4.67823 21.7092 4.179 21.2004C3.67004 20.7007 3.27622 20.096 3.025 19.4284C2.778 18.7914 2.61 18.0654 2.56 17.0014C2.54886 16.7641 2.53886 16.5268 2.53 16.2894L2.525 16.0954C2.50656 15.3659 2.49823 14.6362 2.5 13.9064V11.8504C2.49721 11.121 2.50454 10.3916 2.522 9.6624L2.529 9.4684C2.537 9.2444 2.547 9.0224 2.559 8.7564C2.609 7.6914 2.777 6.9664 3.024 6.3284C3.27537 5.66102 3.66996 5.05685 4.18 4.5584C4.67889 4.04916 5.28296 3.65498 5.95 3.4034C6.588 3.1564 7.313 2.9884 8.378 2.9384L9.09 2.9084L9.284 2.9034C10.0132 2.88498 10.7426 2.87664 11.472 2.8784L13.528 2.8794ZM12.5 7.8794C11.8375 7.87003 11.1798 7.99243 10.565 8.23947C9.95019 8.48652 9.39064 8.85328 8.91884 9.31846C8.44704 9.78364 8.0724 10.3379 7.81668 10.9492C7.56097 11.5604 7.42929 12.2163 7.42929 12.8789C7.42929 13.5415 7.56097 14.1974 7.81668 14.8086C8.0724 15.4199 8.44704 15.9742 8.91884 16.4394C9.39064 16.9045 9.95019 17.2713 10.565 17.5183C11.1798 17.7654 11.8375 17.8878 12.5 17.8784C13.8261 17.8784 15.0978 17.3516 16.0355 16.4139C16.9732 15.4763 17.5 14.2045 17.5 12.8784C17.5 11.5523 16.9732 10.2806 16.0355 9.34287C15.0978 8.40519 13.8261 7.8794 12.5 7.8794ZM12.5 9.8794C12.8985 9.87206 13.2945 9.9442 13.6648 10.0916C14.0351 10.239 14.3723 10.4587 14.6568 10.7379C14.9412 11.0172 15.1672 11.3502 15.3214 11.7177C15.4757 12.0853 15.5552 12.4798 15.5553 12.8784C15.5553 13.277 15.476 13.6716 15.3218 14.0391C15.1677 14.4067 14.9418 14.7398 14.6575 15.0191C14.3731 15.2984 14.036 15.5183 13.6657 15.6658C13.2955 15.8133 12.8995 15.8856 12.501 15.8784C11.7053 15.8784 10.9423 15.5623 10.3797 14.9997C9.81707 14.4371 9.501 13.6741 9.501 12.8784C9.501 12.0828 9.81707 11.3197 10.3797 10.7571C10.9423 10.1945 11.7053 9.8784 12.501 9.8784L12.5 9.8794ZM17.75 6.3794C17.4274 6.39232 17.1223 6.52955 16.8986 6.76238C16.6749 6.9952 16.55 7.30554 16.55 7.6284C16.55 7.95127 16.6749 8.26161 16.8986 8.49443C17.1223 8.72725 17.4274 8.86449 17.75 8.8774C18.0815 8.8774 18.3995 8.74571 18.6339 8.51129C18.8683 8.27687 19 7.95892 19 7.6274C19 7.29588 18.8683 6.97794 18.6339 6.74352C18.3995 6.5091 18.0815 6.3774 17.75 6.3774V6.3794Z"
                    fill="#EDEDED"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white border-opacity-20 mt-12 pt-8">
          <p className="text-center font-poppins text-base text-white">
            © 2025 TCCD - All rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
}
