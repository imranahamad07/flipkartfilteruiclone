import { useState } from "react"
import AllPhones from './Allphones';

export default function Sidevar() {

    const phones = [
        "Apple", "MOTOROLA", "vivo", "Oppo", "Infinix", "Nokia", "Google",
        "Redmi", "Nothing", "POCO", "Realme", "Samsung", "LAVA", "itel", "OnePlus", "Techno",
        "KARBONN", "IQOO", "Jmaz", "ringme", "Micromax", "I call", "Blackzone", "peace", "Lenovo", "Phoneme",
        "LG", "Sony", "HTC", "Jio", "Gionee", "XOLO", "blackberry", "Asus", "acer"
    ]

    const Ram = [
        "1 GB and Below", "2 GB", "3 GB", "4 GB", "6 GB", "8 GB and Above"
    ]

    const [phoneBrand, setPhoneBrand] = useState('');

    let filterPhoneData = phones.filter((items) => {
        return items.toLowerCase().includes(phoneBrand.toLowerCase());
    })

    const [show, setShow] = useState(true);
    const [showAllPhones, setShowAllPhones] = useState(false);
    const [showPhoneData, setShowPhoneData] = useState(false);

    const [showRam, setShowRam] = useState(true);

    return <aside className="w-[18%] mt-2 h-auto p-3 ml-2 bg-(--secondry)">
        <div>
            <section className="w-full border-b border-gray-200 h-12 flex items-center p-3 font-semibold">
                <h2>Filters</h2>
            </section>

            <section className="flex flex-col gap-2 text-[12px] p-3 border-b border-gray-200">
                <p className="font-semibold">
                    CATEGORIES
                </p>

                <p>
                    <i className="ri-arrow-left-s-line"></i> Mobiles & Accessories
                </p>

                <p className="ml-4 font-semibold">
                    Mobiles
                </p>
            </section>

            <section className="h-auto w-full border-b border-gray-200 px-3 relative">
                <div className="w-full h-10 flex justify-between cursor-pointer items-center text-[14px]"
                    onClick={() => setShow(!show)}
                >
                    <p className="font-semibold">Brand</p>
                    {show ? (
                        <i className="ri-arrow-up-s-line"></i>
                    ) : (
                        <i className="ri-arrow-down-s-line"></i>
                    )}

                </div>

                {show && (
                    <div className="w-full py-2">
                        <input type="text"
                            placeholder="Search Brand"
                            onChange={(e) => {
                                setPhoneBrand(e.target.value);
                            }}
                            value={phoneBrand}
                            className="border-b-2 border-gray-300 outline-none w-full focus:border-blue-700"

                        />

                        {filterPhoneData.slice(0, 5).map((data, idx) => (
                            <div className="flex gap-3 mt-3"
                                key={idx}
                            >
                                <input type="checkbox" className="border border-gray-300" />
                                <p className="text-[12px] text-gray-900">{data}</p>
                            </div>
                        ))}

                        <p className="text-[12px] text-(--primary) mt-2 cursor-pointer"
                            onClick={() => setShowAllPhones(!showAllPhones)}
                        >
                            {phones.length - phoneBrand.length} more
                        </p>
                    </div>
                )}

                {showAllPhones && (
                    <AllPhones phones={phones} setShowAllPhones={setShowAllPhones} />
                )}

            </section>

            <section className="w-full h-auto border-b px-3 border-gray-200">
                <div className="w-full h-10 flex justify-between items-center"
                    onClick={() => setShowRam(!showRam)}
                >
                    <p>Ram</p>

                    {showRam ? (
                        <i className="ri-arrow-up-s-line"></i>
                    ) : (
                        <i className="ri-arrow-down-s-line"></i>
                    )}
                </div>


                {Ram.map((data, idx) => (
                    showRam && (
                        <div key={idx}
                            className="flex gap-2 mt-2 text-[14px]"
                        >
                            <input type="checkbox" />
                            <p>{data}</p>
                        </div>
                    )
                ))}
            </section>
        </div>
    </aside>
}