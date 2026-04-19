import React from 'react';

const ProfileSkeleton = () => {
    return (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse">
    <div className="h-40 bg-gray-200" />
    <div className="px-6 pt-0 pb-6">
      <div className="-mt-14 mb-5 flex items-end justify-between">
        <div className="w-28 h-28 rounded-full bg-gray-300 border-4 border-white" />
        <div className="hidden sm:flex gap-8 pb-1">
          {[1,2,3].map(i => (
            <div key={i} className="text-center space-y-1.5">
              <div className="h-5 w-10 bg-gray-200 rounded-full mx-auto" />
              <div className="h-3 w-16 bg-gray-100 rounded-full mx-auto" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 space-y-3">
          <div className="h-5 bg-gray-200 rounded-full w-52" />
          <div className="h-3 bg-gray-100 rounded-full w-80" />
          <div className="flex gap-3">{[1,2,3].map(i=><div key={i} className="h-3 bg-gray-100 rounded-full w-24"/>)}</div>
          <div className="h-3 bg-gray-100 rounded-full w-full max-w-lg" />
          <div className="h-3 bg-gray-100 rounded-full w-3/4" />
          <div className="flex gap-1.5">{[1,2,3,4].map(i=><div key={i} className="w-8 h-8 rounded-lg bg-gray-200"/>)}</div>
          <div className="flex gap-1.5">{[1,2,3,4,5].map(i=><div key={i} className="h-6 w-16 rounded-full bg-gray-200"/>)}</div>
        </div>
        <div className="w-52 rounded-xl bg-gray-100 h-28" />
      </div>
    </div>
    <div className="border-t border-gray-100 px-6 py-3 flex gap-6">
      {[1,2,3].map(i=><div key={i} className="h-4 w-20 bg-gray-200 rounded-full"/>)}
    </div>
  </div>
    )
};

export default ProfileSkeleton;