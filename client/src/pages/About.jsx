const About = () => {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">
                <h1 className="text-4xl font-bold text-primary mb-6 text-center">About Aggarwal Store</h1>

                <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                    <p>
                        Welcome to <span className="font-bold text-gray-900">Aggarwal Store</span>, your trusted neighborhood Kirana store serving the community since 1990.
                    </p>
                    <p>
                        We pride ourselves on providing the freshest vegetables, high-quality staples, and a wide variety of daily needs. From <strong>Safal Matar</strong> to your favorite <strong>Chocolates</strong>, we ensure that every product on our shelves meets the highest standards of quality.
                    </p>
                    <p>
                        Our mission is simple: To bring the convenience of modern shopping while maintaining the trust and personal touch of a traditional family-run store.
                    </p>

                    <div className="bg-green-50 p-6 rounded-lg border-l-4 border-primary mt-8">
                        <h3 className="text-xl font-semibold mb-2">Why Choose Us?</h3>
                        <ul className="list-disc list-inside space-y-2">
                            <li>Fresh & Quality Products</li>
                            <li>Competitive Prices</li>
                            <li>Fast & Reliable Delivery</li>
                            <li>Customer Satisfaction is our Priority</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
