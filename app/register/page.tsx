'use client';

import React from 'react';
import Link from 'next/link';
import GlassCard from '@/components/GlassCard';
import { Button } from '@/components/ui/button';
import { FaShieldHalved, FaArrowLeft, FaRightToBracket } from 'react-icons/fa6';

const Register = () => {
    return (
        <div className="flex items-center justify-center min-h-[80vh] px-4 pt-24">
            <GlassCard className="w-full max-w-lg space-y-6 p-8 text-center bg-white border border-[#111827]/15 shadow-sm rounded-lg">
                <div className="w-16 h-16 rounded-lg bg-[#FBBF24] border border-[#111827]/20 flex items-center justify-center mx-auto text-black shadow-sm">
                    <FaShieldHalved className="w-8 h-8 text-[#111827]" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-black tracking-tight text-[#111827]">Staff &amp; Agent Access Only</h1>
                    <p className="text-black/70 text-sm max-w-sm mx-auto">
                        Public self-registration is closed. Global Pathway Hub management provisions credentials directly for verified counselors, administrators, and partner agents.
                    </p>
                </div>

                <div className="bg-[#F5F5F4] border border-[#111827]/15 rounded-lg p-4 text-left text-xs space-y-2 text-black/70">
                    <div className="font-bold text-[#111827] flex items-center gap-2">
                        <span className="w-2 h-2 rounded-lg bg-[#10B981]"></span>
                        Are you an Education Agent or Counselor?
                    </div>
                    <p>
                        To request partner agency onboarding or obtain staff portal credentials, contact head office management at <span className="text-[#111827] font-bold">globalpathwayhub@gmail.com</span> or call <span className="text-[#111827] font-bold">+880 1410-555054</span>.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Link href="/contact" className="flex-1">
                        <Button className="w-full bg-[#111827] hover:bg-[#111827]/90 text-[#FBBF24] flex items-center justify-center gap-2 rounded-lg font-bold text-xs uppercase tracking-wider h-10">
                            <FaRightToBracket className="w-4 h-4" />
                            Contact Head Office
                        </Button>
                    </Link>
                    <Link href="/" className="flex-1">
                        <Button variant="outline" className="w-full border-[#111827]/30 text-[#111827] hover:bg-[#F5F5F4] flex items-center justify-center gap-2 rounded-lg font-bold text-xs h-10">
                            <FaArrowLeft className="w-4 h-4" />
                            Back to Website
                        </Button>
                    </Link>
                </div>
            </GlassCard>
        </div>
    );
};

export default Register;
