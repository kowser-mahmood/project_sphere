import React, { useState, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CompaniesTable() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('All');
  const itemsPerPage = 8;

  useEffect(() => {
    // Fetch data from JSON file
    const fetchData = async () => {
      try {
        const response = await fetch('/public/data/companies.json');
        const data = await response.json();
        setCompanies(data.companies);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter companies based on search and status
  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || company.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedCompanies = filteredCompanies.slice(startIdx, startIdx + itemsPerPage);

  const getStatusColor = (status) => {
    const statusMap = {
      Active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      Inactive: 'bg-red-100 text-red-700 border-red-200',
      Blocked: 'bg-red-100 text-red-700 border-red-200'
    };
    return statusMap[status] || statusMap.Inactive;
  };

  const getStatusDot = (status) => {
    const dotMap = {
      Active: 'bg-emerald-500',
      Inactive: 'bg-red-500',
      Blocked: 'bg-red-500'
    };
    return dotMap[status] || dotMap.Inactive;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading companies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-2">
                Companies
              </h1>
              <p className="text-slate-500 text-sm font-medium">Manage and view all company contacts</p>
            </div>
          </div>

          {/* Status Filter Buttons */}
          <div className="flex gap-3 mb-6">
            {['All', 'Active', 'Inactive', 'Blocked'].map((status) => (
              <button
                key={status}
                onClick={() => {
                  setStatusFilter(status);
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  statusFilter === status
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                {status}
                {status !== 'All' && (
                  <span className="ml-2 text-xs opacity-75">
                    ({companies.filter(c => c.status === status).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, company, or email..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm hover:shadow-md"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden animate-fade-in" style={{ animationDelay: '100ms' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">User's Name</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Company</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Phone Number</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Country</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedCompanies.length > 0 ? (
                  paginatedCompanies.map((company, idx) => (
                    <tr
                      key={company.id}
                      className="hover:bg-slate-50 transition-colors duration-200 group"
                      style={{ animationDelay: `${idx * 30}ms` }}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${
                            ['from-blue-400 to-blue-600', 'from-purple-400 to-purple-600', 'from-pink-400 to-pink-600', 'from-green-400 to-green-600'][idx % 4]
                          } flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                            {company.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium text-slate-900">{company.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-700 font-medium">{company.company}</td>
                      <td className="px-6 py-4 text-slate-600 font-mono text-sm">{company.phoneNumber}</td>
                      <td className="px-6 py-4 text-slate-600 truncate">{company.email}</td>
                      <td className="px-6 py-4 text-slate-700">{company.country}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => {
                            const newStatus = company.status === 'Active' ? 'Inactive' : 'Active';
                            setCompanies(companies.map(c => 
                              c.id === company.id ? { ...c, status: newStatus } : c
                            ));
                          }}
                          className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-200 hover:shadow-md cursor-pointer ${getStatusColor(company.status)}`}
                        >
                          <span className={`w-2 h-2 rounded-full ${getStatusDot(company.status)}`}></span>
                          {company.status}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-16 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <Search className="w-10 h-10 text-slate-300" />
                        <p className="text-slate-500 font-medium">No companies found matching your search</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredCompanies.length > 0 && (
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <p className="text-sm text-slate-600">
                Showing <span className="font-semibold text-slate-900">{startIdx + 1}</span> to{' '}
                <span className="font-semibold text-slate-900">{Math.min(startIdx + itemsPerPage, filteredCompanies.length)}</span> of{' '}
                <span className="font-semibold text-slate-900">{filteredCompanies.length}</span> results
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-2 hover:bg-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 hover:text-slate-900"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 rounded-lg font-semibold transition-all text-sm ${
                        currentPage === page
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 hover:bg-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-slate-600 hover:text-slate-900"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}