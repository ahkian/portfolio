import Image from "next/image";

export default function About() {
  return (
    <div className="flex flex-col items-left pl-30 gap-4">
      <h4 className="pb-3">Welcome to my portfolio. It is currently a work in progress. </h4>
      <Image
        className="rounded-full"
        src='/headshot.jpg'
        width={120}
        height={120}
        alt="profile picture missing"
      />
    </div>
  );
}
