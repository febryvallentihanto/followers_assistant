import React, { useState } from 'react';
import { FileJson, CheckCircle, AlertCircle } from 'lucide-react';

interface FileUploadProps {
  onProcess: (followersFile: File, followingFile: File) => void;
  isLoading: boolean;
  error: string | null;
}

const FileUpload: React.FC<FileUploadProps> = ({ onProcess, isLoading, error }) => {
  const [followersFile, setFollowersFile] = useState<File | null>(null);
  const [followingFile, setFollowingFile] = useState<File | null>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'followers' | 'following'
  ) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (type === 'followers') {
        setFollowersFile(file);
      } else {
        setFollowingFile(file);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (followersFile && followingFile) {
      onProcess(followersFile, followingFile);
    }
  };

  const isReady = followersFile && followingFile;

  return (
    <div 
      className="w-auto mx-4 sm:w-full sm:max-w-2xl sm:mx-auto mt-6 sm:mt-10 p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors duration-200 ease-in-out"
    >
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mb-2 transition-colors duration-200">Unggah Data Instagram</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base px-2 transition-colors duration-200">
          Silakan unggah file <code className="bg-slate-100 dark:bg-slate-700 px-1 py-0.5 rounded text-slate-700 dark:text-slate-200 text-xs sm:text-sm break-all transition-colors duration-200">followers_1.json</code> dan <code className="bg-slate-100 dark:bg-slate-700 px-1 py-0.5 rounded text-slate-700 dark:text-slate-200 text-xs sm:text-sm break-all transition-colors duration-200">following.json</code> Anda.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          {/* Followers Input */}
          <div className={`relative border-2 border-dashed rounded-xl p-3 sm:p-6 flex flex-col items-center justify-center text-center transition-all duration-200 ${followersFile ? 'border-green-400 bg-green-50 dark:bg-green-900/20 dark:border-green-500' : 'border-slate-300 dark:border-slate-600 hover:border-violet-400 dark:hover:border-violet-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}>
            <input
              type="file"
              accept=".json"
              onChange={(e) => handleFileChange(e, 'followers')}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={isLoading}
            />
            {followersFile ? (
              <>
                <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-green-500 mb-2 sm:mb-3" />
                <p className="font-medium text-slate-900 dark:text-slate-100 truncate max-w-full px-1 text-xs sm:text-sm">{followersFile.name}</p>
                <p className="text-[10px] sm:text-xs text-green-600 dark:text-green-400 mt-0.5 sm:mt-1">Siap diproses</p>
              </>
            ) : (
              <>
                <FileJson className="w-8 h-8 sm:w-10 sm:h-10 text-slate-400 dark:text-slate-500 mb-2 sm:mb-3 transition-colors duration-200" />
                <p className="font-medium text-slate-700 dark:text-slate-300 text-xs sm:text-base transition-colors duration-200">followers_1.json</p>
                <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1 transition-colors duration-200">Klik untuk unggah</p>
              </>
            )}
          </div>

          {/* Following Input */}
          <div className={`relative border-2 border-dashed rounded-xl p-3 sm:p-6 flex flex-col items-center justify-center text-center transition-all duration-200 ${followingFile ? 'border-green-400 bg-green-50 dark:bg-green-900/20 dark:border-green-500' : 'border-slate-300 dark:border-slate-600 hover:border-violet-400 dark:hover:border-violet-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}>
            <input
              type="file"
              accept=".json"
              onChange={(e) => handleFileChange(e, 'following')}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={isLoading}
            />
             {followingFile ? (
              <>
                <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-green-500 mb-2 sm:mb-3" />
                <p className="font-medium text-slate-900 dark:text-slate-100 truncate max-w-full px-1 text-xs sm:text-sm">{followingFile.name}</p>
                <p className="text-[10px] sm:text-xs text-green-600 dark:text-green-400 mt-0.5 sm:mt-1">Siap diproses</p>
              </>
            ) : (
              <>
                <FileJson className="w-8 h-8 sm:w-10 sm:h-10 text-slate-400 dark:text-slate-500 mb-2 sm:mb-3 transition-colors duration-200" />
                <p className="font-medium text-slate-700 dark:text-slate-300 text-xs sm:text-base transition-colors duration-200">following.json</p>
                <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1 transition-colors duration-200">Klik untuk unggah</p>
              </>
            )}
          </div>
        </div>

        {error && (
          <div 
            className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg border border-red-100 dark:border-red-800 text-sm animate-fade-in-up"
          >
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={!isReady || isLoading}
          className={`w-full py-3.5 px-6 rounded-xl font-semibold text-white shadow-lg transition-all duration-200 flex items-center justify-center gap-2
            ${!isReady || isLoading 
              ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed shadow-none text-slate-500 dark:text-slate-400' 
              : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 hover:shadow-indigo-200 dark:hover:shadow-none transform hover:-translate-y-0.5 active:scale-[0.98]'
            }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            <>
              Submit
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default FileUpload;