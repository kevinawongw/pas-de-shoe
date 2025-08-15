import React, { useState } from 'react';
import { Calculator, Users, GitCompare, ChevronRight, Star, Ruler, User, Menu, X, ArrowRight } from 'lucide-react';
import Header from './Header';
import ToolCard from './ToolCard';
import RecommendationCard from './RecommendationCard';
import SizeCalculator from './SizeCalculator';
import ShoeComparison from './ShoeComparison';
import Footer from './Footer';
import { sampleRecommendations, comparisonShoes } from '../data/shoeData';

const PasDeShoe = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('recommendations');

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Smart Tools for
            <span className="block bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
              Pointe Shoe Success
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Get personalized recommendations, calculate your perfect size, and compare shoes with our intelligent tools designed for dancers.
          </p>
        </div>
      </section>

      {/* Tool Selection */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <ToolCard
              icon={Users}
              title="Get Recommendations"
              description="AI-powered suggestions based on your foot type, experience, and preferences"
              isActive={activeTab === 'recommendations'}
              onClick={() => setActiveTab('recommendations')}
            />
            <ToolCard
              icon={Calculator}
              title="Size Calculator"
              description="Find your perfect pointe shoe size with our precise measurement tool"
              isActive={activeTab === 'calculator'}
              onClick={() => setActiveTab('calculator')}
            />
            <ToolCard
              icon={GitCompare}
              title="Compare Shoes"
              description="Side-by-side comparison of different pointe shoe models and brands"
              isActive={activeTab === 'comparison'}
              onClick={() => setActiveTab('comparison')}
            />
          </div>

          {/* Tool Content */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
            {activeTab === 'recommendations' && (
              <div>
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Your Personalized Recommendations</h3>
                  <p className="text-gray-600">Based on your profile: Intermediate level, Medium foot width, High arch</p>
                  <button className="mt-4 bg-rose-100 text-rose-700 px-6 py-2 rounded-full text-sm font-medium hover:bg-rose-200 transition-all">
                    Update Profile
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {sampleRecommendations.map((shoe) => (
                    <RecommendationCard key={shoe.id} shoe={shoe} />
                  ))}
                </div>

                <div className="text-center mt-8">
                  <button className="bg-gradient-to-r from-rose-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-200">
                    Retake Quiz for New Recommendations
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'calculator' && <SizeCalculator />}

            {activeTab === 'comparison' && <ShoeComparison shoes={comparisonShoes} />}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PasDeShoe;