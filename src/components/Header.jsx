import logo from "../assets/druva-farms-logo.webp"

export default function Header() {
    return (<>
        <nav>
            <div className="flex bg-white items-center justify-between px-[128px] fixed w-full py-2 z-100 h-24">

                <div id="logo"><img src={logo} alt="" width={160} /></div>
                <div id="links" className="flex gap-8">
                    <a href="/" className="font-medium text-lg">Home</a>
                    <a href="/about" className="font-medium text-lg">About</a>
                    <a href="/blogs" className="font-medium text-lg">Blog</a>
                </div>
            </div>
        </nav>
    </>)
}