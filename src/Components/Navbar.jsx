export default function Navbar() {
    return <nav className={`bg-(--primary) w-full flex gap-4 justify-center items-center h-14`}>
        <div className={`h-8 w-30 flex justify-center items-center`}>
            <img src={`https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fk-plus_3b0baa.png`} alt="Logo"
                fetchPriority="high"
                className="w-full h-full"
            />
        </div>

        <div className="w-[40%] bg-white h-9 rounded flex justify-center items-center">
            <input type="text"
                className="w-[90%] h-full outline-none p-3"
            />
            <button className="w-[10%] cursor-pointer justify-center h-full items-center">
                <i className="ri-search-line"></i>
            </button>
        </div>

        <div className="flex text-(--secondry) justify-center gap-6 items-center">
            <p>Imran</p>
            <p>Become a Seller</p>
            <p>More</p>
            <p>Cart</p>
        </div>
    </nav>
}