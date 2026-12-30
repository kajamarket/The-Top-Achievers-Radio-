import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { BRAND } from '../data/radioData';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="bg-[#e9e9ec] py-20 px-5 text-center">
      <Seo
        title="404 — Page Not Found"
        description={`The requested page could not be found on ${BRAND.name}.`}
        path="/404/"
        type="website"
      />

      <div className="max-w-md mx-auto bg-white border border-[#17181c]/10 rounded-[6px] p-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#17181c]/46 mb-3">
          Error 404
        </p>
        <h1 className="text-[32px] font-extrabold tracking-[-0.03em] text-[#17181c] mb-4">
          Record not found
        </h1>
        <p className="text-[14px] text-[#17181c]/65 leading-relaxed mb-8">
          The page or broadcast you followed may have moved. Head back to the Record Wall or browse all shows.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="px-5 py-2.5 bg-[#17181c] text-white font-mono text-[10px] uppercase tracking-[0.09em] rounded-[4px] hover:bg-[#17181c]/85"
          >
            Back to Wall
          </Link>
          <Link
            to="/archives/"
            className="px-5 py-2.5 border border-[#17181c]/20 text-[#17181c] font-mono text-[10px] uppercase tracking-[0.09em] rounded-[4px] hover:border-[#17181c]"
          >
            Show Archives
          </Link>
        </div>
      </div>
    </div>
  );
};
