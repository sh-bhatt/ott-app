// @ts-nocheck

export default function ProfilePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-3xl font-bold mb-8">Hey You!</h1>
      
      <div className="flex space-x-8">
        <div className="flex flex-col items-center cursor-pointer group">
          <img
            src="https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/man-user-circle-icon.png"
            alt="User"
            className="w-32 h-32 rounded-md group-hover:ring-4 group-hover:ring-gray-400"
          />
          <p className="mt-3 text-lg">User</p>
        </div>

      
      </div>

      <button className="mt-12 px-6 py-2 border border-gray-400 text-gray-400 hover:text-white hover:border-white rounded">
        Manage Profiles
      </button>
    </div>
  );
}
