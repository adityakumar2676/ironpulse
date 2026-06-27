const pricings = [
    {
        id: 1,
        name: "Basic",
        price: 999,
        duration: "Month",
        description: "Perfect for beginners starting their fitness journey.",
        features: [
            "Gym Access",
            "Locker Facility",
            "Free Fitness Assessment",
            "Standard Equipment Access",
        ],
        popular: false,
    },
    {
        id: 2,
        name: "Pro",
        price: 1999,
        duration: "Month",
        description:
            "Ideal for regular members focused on consistent progress.",
        features: [
            "Everything in Basic",
            "Personalized Workout Plan",
            "Group Fitness Classes",
            "Priority Support",
            "Body Composition Tracking",
        ],
        popular: true,
    },
    {
        id: 3,
        name: "Elite",
        price: 3499,
        duration: "Month",
        description: "Complete fitness experience with premium benefits.",
        features: [
            "Everything in Pro",
            "Personal Trainer Sessions",
            "Nutrition Guidance",
            "Unlimited Group Classes",
            "Recovery & Stretching Sessions",
            "VIP Member Benefits",
        ],
        popular: false,
    },
];
export default pricings;
