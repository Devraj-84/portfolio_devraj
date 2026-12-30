
import React from "react";
import {
    GraduationCap,
    Code,
    Mail,
    Instagram,
    Linkedin,
    Github,
    Twitter,
    Send,
    MapPin,
    Download
} from "lucide-react";

import data from "../../assets/data.json";

function Section({ title, icon: Icon, children }) {
    return (
        <section className="flex flex-col gap-16">
            <header className="grid items-baseline gap-x-10 lg:grid-cols-4">
                <div className="lg:col-span-3 lg:col-start-2 flex items-center gap-3">
                    {Icon && <Icon className="text-blue-600" size={24} />}
                    <h2 className="text-2xl font-bold text-blue-600">{title}</h2>
                </div>
            </header>
            {children}
        </section>
    );
}

function ContactItem({ icon: Icon, children }) {
    return (
        <li>
            <Icon className="inline mr-2 text-blue-500" size={16} />
            {children}
        </li>
    );
}

function ContactLink({ href, children }) {
    return (
        <a href={href} className="text-blue-500 hover:underline">
            {children}
        </a>
    );
}

function EducationItem({ time, degree, university, location }) {
    return (
        <div className="grid items-baseline gap-x-10 lg:grid-cols-4">
            <div className="lg:text-right">
                <span>{time}</span>
            </div>

            <div className="lg:col-span-3">
                <h3 className="inline font-bold">{degree}</h3>{" "}
                <span>at {university}</span>
                <p>{location}</p>
            </div>
        </div>
    );
}

function Resume() {
    return (
        <main className="mb-24 mt-6 flex flex-col items-center justify-center px-6">

            <div className="w-full max-w-4xl">

                {/* Download Resume Button - Top Right */}
                <div className="mb-10 flex justify-end">
                    <a
                        href="/Devraj-Mahera-Resume.pdf"
                        download="Devraj-Mahera-Resume.pdf"
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:bg-blue-700 hover:shadow-lg"
                    >
                        <Download size={20} />
                        Download Resume
                    </a>
                </div>

                <div className="flex flex-col gap-10">

                    {/* Open Source Contributions */}
                    {data.openSourceContributionsTitle && (
                        <Section title="Open Source Contributions" icon={Code}>
                            <div className="grid items-baseline gap-x-10 lg:grid-cols-4">
                                <div className="lg:text-right">
                                    <span>{data.openSourceContributionSince}</span>
                                </div>

                                <div className="lg:col-span-3">
                                    <h3 className="inline font-bold">
                                        {data.openSourceContributionsTitle}
                                    </h3>

                                    <ul className="mx-5 my-2 list-disc">
                                        <li>{data.openSourceContributionDetails1}</li>
                                        <li>{data.openSourceContributionsDetails2}</li>
                                        <li>{data.openSourceContributionsDetails3}</li>
                                        <li>
                                            <a
                                                href={data.openSourceContributionsUrl}
                                                className="text-blue-500"
                                            >
                                                {data.openSourceContributionsUrlText}
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Section>
                    )}

                    {/* Education */}
                    <Section title="Education" icon={GraduationCap}>
                        <EducationItem
                            time={data.mastersCollegeTime}
                            degree={data.mastersDegree}
                            university={data.mastersUniversity}
                            location={data.mastersUniversityLocation}
                        />

                        <EducationItem
                            time={data.bachelorsCollegeTime}
                            degree={data.bachelorsDegree}
                            university={data.bachelorsUniversity}
                            location={data.bachelorsUniversityLocation}
                        />
                    </Section>

                    {/* Skills and Tech Stack */}
                    <Section title="Skills and Tech Stack" icon={Code}>
                        <ul className="mx-5 my-2 list-disc">
                            <li>{data.knownSkills}</li>
                            <li>{data.knownLibrariesAndFrameWorks}</li>
                            <li>{data.knownTools}</li>
                            <li>Currently improving skills by building projects</li>
                        </ul>
                    </Section>

                    {/* Contact Info */}
                    <Section title="Contact Info" icon={Send}>
                        <ul className="mx-5 my-2 list-disc">
                            <ContactItem icon={Mail}>
                                <ContactLink href={data.mailto}>
                                    {data.email}
                                </ContactLink>
                            </ContactItem>

                            <ContactItem icon={Instagram}>
                                <ContactLink href="https://www.instagram.com/mahera_devraj845/">
                                    @maheradevraj845
                                </ContactLink>
                            </ContactItem>

                            <ContactItem icon={Linkedin}>
                                <ContactLink href={data.linkedinUrl}>
                                    @{data.linkedinUserName}
                                </ContactLink>
                            </ContactItem>

                            <ContactItem icon={Github}>
                                <ContactLink href={data.githubUrl}>
                                    @{data.githubUserName}
                                </ContactLink>
                            </ContactItem>

                            {data.XUrl && (
                                <ContactItem icon={Twitter}>
                                    <ContactLink href={data.XUrl}>
                                        @{data.XUserName}
                                    </ContactLink>
                                </ContactItem>
                            )}

                            {data.devToUrl && (
                                <ContactItem icon={Code}>
                                    <ContactLink href={data.devToUrl}>
                                        @{data.devToUserName}
                                    </ContactLink>
                                </ContactItem>
                            )}

                            {data.telegramUrl && (
                                <ContactItem icon={Send}>
                                    <ContactLink href={data.telegramUrl}>
                                        @{data.telegramUserName}
                                    </ContactLink>
                                </ContactItem>
                            )}

                            <ContactItem icon={MapPin}>
                                {data.city} (open to relocation)
                            </ContactItem>
                        </ul>
                    </Section>

                </div>
            </div>
        </main>
    );
}

export default Resume;
    