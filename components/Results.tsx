import React, { useState, useMemo } from 'react';
import { InstagramUser, TabType } from '../types';
import UserCard from './UserCard';
import { Users, UserMinus, ArrowUpDown, Search, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface ResultsProps {
  followers: InstagramUser[];
  notFollowingBack: InstagramUser[];
}

const Results: React.FC<ResultsProps> = ({ followers, notFollowingBack }) => {
  const [activeTab, setActiveTab] = useState<TabType>('notFollowingBack');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [searchQuery, setSearchQuery] = useState('');

  const activeDataRaw = activeTab === 'followers' ? followers : notFollowingBack;

  // Logic sorting dan filtering
  const processedData = useMemo(() => {
    // 1. Filter by Search
    const filtered = activeDataRaw.filter((user) => 
      user.username.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // 2. Sort
    return filtered.sort((a, b) => {
      if (sortOrder === 'newest') {
        return b.timestamp - a.timestamp; // Descending
      } else {
        return a.timestamp - b.timestamp; // Ascending
      }
    });
  }, [activeDataRaw, sortOrder, searchQuery]);

  const handleExportPDF = () => {
    const doc = new jsPDF();
    const title = activeTab === 'followers' ? 'Daftar Pengikut (Followers)' : 'Tidak Mengikuti Balik (Not Following Back)';
    const dateStr = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // Header Document
    doc.setFontSize(18);
    doc.text('Laporan Analisis Instagram', 14, 22);
    
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Kategori: ${title}`, 14, 30);
    doc.text(`Tanggal Cetak: ${dateStr}`, 14, 36);
    doc.text(`Total Akun: ${processedData.length}`, 14, 42);

    // Table Data
    const tableColumn = ["No", "Username", "Tanggal Follow", "Link Profil"];
    const tableRows: any[] = [];

    processedData.forEach((user, index) => {
      const rowData = [
        index + 1,
        user.username,
        user.dateStr,
        user.profileUrl
      ];
      tableRows.push(rowData);
    });

    // Generate Table dengan styling rapi
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 50,
      theme: 'grid',
      headStyles: { 
        fillColor: [37, 99, 235], // Blue-600
        halign: 'center',
        valign: 'middle'
      },
      styles: { 
        fontSize: 10, 
        cellPadding: 3,
        valign: 'middle',
        overflow: 'linebreak' // Memastikan teks panjang turun ke bawah, bukan terpotong
      },
      columnStyles: {
        0: { cellWidth: 15, halign: 'center' }, // No
        1: { cellWidth: 50 }, // Username
        2: { cellWidth: 40, halign: 'center' }, // Tanggal (Fixed width & centered)
        3: { cellWidth: 'auto' } // Link Profil mengisi sisa ruang
      },
      alternateRowStyles: { fillColor: [241, 245, 249] } // Slate-100
    });

    doc.save(`Analisis_IG_${activeTab}_${new Date().toISOString().slice(0,10)}.pdf`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-6 sm:mt-8 px-4 sm:px-6 lg:px-8 pb-20">
      
      {/* Slider Tabs System */}
      <div 
        className="flex flex-col items-center justify-center mb-8 gap-3"
      >
        <div className="relative bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl flex w-full max-w-lg shadow-inner transition-colors duration-200">
          
          {/* Animated Slider Background (The "Pill") */}
          <div 
            className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-lg bg-blue-600 shadow-md transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              activeTab === 'notFollowingBack' ? 'translate-x-[calc(100%+6px)]' : 'translate-x-0'
            }`}
          />

          {/* Button: Followers */}
          <button
            onClick={() => { setActiveTab('followers'); setSearchQuery(''); }}
            className={`relative z-10 w-1/2 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'followers' 
                ? 'text-white' 
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Users size={18} />
            <span className="truncate hidden sm:inline">Pengikut</span>
            <span className="truncate sm:hidden">Pengikut</span>
            <span className={`ml-1 px-2 py-0.5 rounded-full text-xs font-bold transition-all duration-200 whitespace-nowrap ${
              activeTab === 'followers' 
                ? 'bg-white/20 text-white' 
                : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
            }`}>
              {followers.length}
            </span>
          </button>
          
          {/* Button: Not Following Back */}
          <button
            onClick={() => { setActiveTab('notFollowingBack'); setSearchQuery(''); }}
            className={`relative z-10 w-1/2 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'notFollowingBack' 
                ? 'text-white' 
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <UserMinus size={18} />
            <span className="truncate hidden sm:inline">Tidak Follback</span>
            <span className="truncate sm:hidden">Tdk Follback</span>
            <span className={`ml-1 px-2 py-0.5 rounded-full text-xs font-bold transition-all duration-200 whitespace-nowrap ${
              activeTab === 'notFollowingBack' 
                ? 'bg-white/20 text-white' 
                : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
            }`}>
              {notFollowingBack.length}
            </span>
          </button>
        </div>
        
        {/* Helper text below slider */}
        <p className="text-sm text-slate-500 dark:text-slate-400 animate-fade-in-up text-center px-2" key={activeTab + '-text'}>
          {activeTab === 'followers' 
            ? `Menampilkan total ${followers.length} akun yang mengikuti Anda.`
            : `Menampilkan total ${notFollowingBack.length} akun yang tidak mengikuti balik.`
          }
        </p>
      </div>

      {/* Control Bar: Search, Sort, Export */}
      <div 
        className="flex flex-col md:flex-row items-stretch md:items-center gap-3 mb-6 transition-colors duration-200"
      >
        
        {/* Search Bar - Flexible width */}
        <div className="relative w-full md:flex-1 group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Cari username..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-10 pr-3 h-[42px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm placeholder-slate-400 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 shadow-sm"
          />
        </div>

        {/* Action Group (Count, Sort, Export) */}
        <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
          
          <div className="flex items-center gap-2 w-full sm:w-auto ml-auto sm:ml-0">
            {/* Sort Dropdown */}
            <div className="flex flex-1 sm:flex-initial items-center gap-2 bg-white dark:bg-slate-800 px-2 h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-all duration-200 min-w-[110px]">
               <div className="text-slate-400 shrink-0">
                  <ArrowUpDown size={16} />
               </div>
               <select
                 value={sortOrder}
                 onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
                 className="bg-transparent text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 [&>option]:bg-white [&>option]:text-slate-900 dark:[&>option]:bg-slate-800 dark:[&>option]:text-slate-200 h-full py-1 w-full"
               >
                 <option value="newest">Terbaru</option>
                 <option value="oldest">Terlama</option>
               </select>
            </div>

            {/* Export PDF Button */}
            <button
              onClick={handleExportPDF}
              disabled={processedData.length === 0}
              className="flex items-center justify-center gap-2 px-4 h-[42px] bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-xl text-sm font-medium transition-all duration-200 active:scale-95 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              title="Ekspor daftar ke PDF"
            >
              <Download size={16} />
              <span>PDF</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Grid */}
      {processedData.length === 0 ? (
        <div 
          className="animate-fade-in-up text-center py-20 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 transition-all duration-200"
          key="empty-state"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-700 mb-4 transition-colors duration-200">
            {searchQuery ? (
              <Search size={32} className="text-slate-400 dark:text-slate-500" />
            ) : (
              <Users size={32} className="text-slate-400 dark:text-slate-500" />
            )}
          </div>
          <p className="text-lg font-medium text-slate-700 dark:text-slate-200">
            {searchQuery ? `Tidak ada hasil untuk "${searchQuery}"` : 'Tidak ada data ditemukan'}
          </p>
          <p className="text-slate-500 dark:text-slate-400">
            {searchQuery ? 'Coba kata kunci lain' : 'Kategori ini kosong.'}
          </p>
        </div>
      ) : (
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-fade-in-up"
          key={activeTab} // Kunci ini penting untuk memicu animasi ulang saat tab berubah
        >
          {processedData.map((user) => (
             <UserCard key={user.username} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Results;