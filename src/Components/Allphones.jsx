import { useState } from "react"

export default function Allphones({ phones, setShowAllPhones }) {

    const [userSearch, setUserSearch] = useState('');

    const filterData = phones.filter((items) => {
        return items.toLowerCase().includes(userSearch.toLowerCase());
    })

    return <div className="w-[50vw] h-[50vh] bg-(--secondry) absolute top-0">

        <div className="w-full h-[7.5vh] flex bg-[#fafafa] justify-between items-center p-2">
            <input type="text"
                placeholder="Search Phones"
                onChange={(e) => setUserSearch(e.target.value)}
                value={userSearch}
                className="border border-(--primary) outline-none bg-(--secondry) rounded"
            />
            <i className="ri-close-line cursor-pointer"
                onClick={() => setShowAllPhones(false)}
            ></i>
        </div>

        <div className="w-full h-[35vh] overflow-x-auto p-2">
            <div className="grid grid-flow-col grid-rows-6 gap-x-10 gap-y-3 w-max">
                {filterData.map((data, idx) => (
                    <label key={idx} className="flex text-[14px] items-center gap-2 whitespace-nowrap">
                        <input type="checkbox" />
                        <span>{data}</span>
                    </label>
                ))}
            </div>
        </div>

        <div className="w-full h-[7.5vh] flex justify-end items-center gap-3 p-2 bg-[#fafafa]">
            <p className="text-(--primary) cursor-pointer font-semibold) ">
                Clear All
            </p>
            <p className="bg-(--primary) p-1 rounded cursor-pointer text-(--secondry)">
                Apply Filters
            </p>
        </div>

    </div>
}