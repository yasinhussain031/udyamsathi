"""MoFPI PMFME revised ODOP list, 13 March 2024, table 21.
Short product labels. District designations are not crop output or demand data.
"""
SOURCE = "https://www.mofpi.gov.in/sites/default/files/revised_list_of_odop_for_35_states_13.03.2024_1.pdf#page=24"
PRODUCTS = {
    "Ahmednagar": "Dairy", "Akola": "Pulses", "Amravati": "Mandarin oranges",
    "Aurangabad": "Maize", "Beed": "Custard apple", "Bhandara": "Rice",
    "Buldhana": "Guava", "Chandrapur": "Rice", "Dhule": "Bananas",
    "Gadchiroli": "Minor forest produce", "Gondia": "Rice",
    "Hingoli": "Spices including turmeric", "Jalgaon": "Bananas",
    "Jalna": "Sweet oranges", "Kolhapur": "Sugarcane and jaggery",
    "Latur": "Tomatoes", "Mumbai": "Marine products",
    "Mumbai Suburban": "Marine products", "Nagpur": "Mandarin oranges",
    "Nanded": "Spices including turmeric and chilli", "Nandurbar": "Millets",
    "Nashik": "Onions", "Osmanabad": "Pulses", "Palghar": "Sapota",
    "Parbhani": "Sugarcane and jaggery", "Pune": "Tomatoes",
    "Raigad": "Marine products", "Ratnagiri": "Mangoes", "Sangli": "Grapes",
    "Satara": "Sugarcane and jaggery", "Sindhudurg": "Mangoes",
    "Solapur": "Millets and wheat", "Thane": "Millets",
    "Wardha": "Spices including turmeric", "Washim": "Oilseeds",
    "Yavatmal": "Spices including turmeric",
}
INDEX = {name.casefold(): name for name in PRODUCTS}
INDEX.update({"ahilyanagar":"Ahmednagar", "dharashiv":"Osmanabad",
              "chhatrapati sambhajinagar":"Aurangabad", "nasik":"Nashik",
              "mumbai city":"Mumbai", "buldana":"Buldhana", "gondiya":"Gondia"})

def lookup(location):
    parts = [" ".join(p.casefold().replace("-", " ").split()) for p in location.split(",")]
    if parts[-1] in {"maharashtra", "mh"}:
        parts.pop()
    elif len(parts) > 1 or parts[-1] == "aurangabad":
        return None
    if not parts:
        return None
    district = INDEX.get(parts[-1].removesuffix(" district").removesuffix(" rural"))
    if district:
        return dict(district=district, product=PRODUCTS[district], state="Maharashtra",
                    source=SOURCE, as_of="2024-03-13")
