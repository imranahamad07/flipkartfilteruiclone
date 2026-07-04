export default function OptionMenu(){

    const options = [
        "Electronics", "Tvs & Appliances", "Men", "Women", "baby & Kids", "Home & Furniture", "Sports, Books & More", "Flights", "Offer Zone", "Grocery"
    ]

    return <div className="w-full font-semibold text-sm flex items-center justify-center gap-8 h-9 bg-(--secondry)">
       {options.map((data, idx) => (
        <p key={idx} 
            className="cursor-pointer"
        >
            {data}
        </p>
       ))}
    </div>
}