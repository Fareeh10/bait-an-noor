import logo from "../assets/logo.webp"

function About(){
    return (
        <div id="about" className="flex flex-col items-center gap-6 px-12 py-16 bg-[#d0d0d041]">
            <img className="w-40" src={logo}></img>
            <h2 className="sansation-bold primary-color text-3xl text-center">Welcome to Bait An Noor Academy</h2>
            <p className="sansation-regular secondary-color text-lg max-w-3xl text-center">
                Bait An Noor Academy offers live online classes in Quran, Arabic, and Islamic Studies for both children and adults. Through engaging, interactive sessions led by experienced teachers, we create a nurturing environment where learners of every age can grow in knowledge and faith.
            </p>
        </div>
    );f
}

export default About;