import ProfileImage from "../../public/images/header.jpeg";

export default function Hero() {
  return (
    <div className="flex relative">
      <img className="w-full" src={ProfileImage} alt="" />
      <div className="absolute bg-black/40 w-full h-full" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-center">
        <div className="text-4xl font-bold">Hi, I'm Ridho</div>
        <div className="text-2xl">I am Web Developer</div>
      </div>
    </div>
  );
}
