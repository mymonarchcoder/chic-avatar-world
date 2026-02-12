import { useState } from "react";
import {
  Heart,
  Search,
  ShoppingBag,
  User,
  Scan,
  Upload,
  Sparkles,
  Send,
  MessageCircle,
  X,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Repeat,
  Brain,
  ChevronRight,
  Eye,
  Camera,
  Ruler,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { tryOnWidgetProducts } from "@/data/tryOnWidgetProducts";
import EmbeddableTryOnWidget from "@/components/EmbeddableTryOnWidget";

const TryOnWidgetDemo = () => {
  const [activeTab, setActiveTab] = useState("products");
  const [selectedProduct, setSelectedProduct] = useState(tryOnWidgetProducts[0]);
  const [showTryOnModal, setShowTryOnModal] = useState(false);
  const [selectedBodyType, setSelectedBodyType] = useState("");
  const [selectedHeight, setSelectedHeight] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", content: "Welcome! I'm your AI style assistant. I can help you find the perfect fit, suggest outfits, or answer sizing questions. What can I help you with?" },
  ]);
  const [chatInput, setChatInput] = useState("");

  const bodyTypes = [
    { id: "petite", label: "Petite", icon: "5'0\"-5'3\"" },
    { id: "athletic", label: "Athletic", icon: "Toned" },
    { id: "curvy", label: "Curvy", icon: "Hourglass" },
    { id: "plus", label: "Plus", icon: "14+" },
  ];

  const heights = [
    { id: "short", label: "5'0\" - 5'3\"" },
    { id: "average", label: "5'4\" - 5'7\"" },
    { id: "tall", label: "5'8\" - 6'0\"" },
    { id: "verytall", label: "6'0\"+" },
  ];

  const handleChatSend = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setChatInput("");
    // Simulated assistant reply
    setTimeout(() => {
      const replies = [
        `Great question about "${userMsg}"! Based on your body profile, I'd recommend the ${tryOnWidgetProducts[Math.floor(Math.random() * tryOnWidgetProducts.length)].name} — it's our best seller for your body type.`,
        `I love that you're thinking about fit! For "${userMsg}", try using our virtual try-on to see how it looks on your avatar before buying.`,
        `Based on trending data, "${userMsg}" pairs perfectly with our ${tryOnWidgetProducts[1].name}. Want me to set up a try-on session?`,
      ];
      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", content: replies[Math.floor(Math.random() * replies.length)] },
      ]);
    }, 800);
  };

  const handleStartTryOn = () => {
    if (!selectedBodyType || !selectedHeight) return;
    setShowTryOnModal(false);
    const params = new URLSearchParams({
      bodyType: selectedBodyType,
      height: selectedHeight,
    });
    window.open(
      `${window.location.origin}/avatar-generation?${params.toString()}`,
      "_blank",
      "width=1200,height=800"
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-center py-2.5 text-sm font-medium tracking-wide">
        VIRTUAL TRY-ON WIDGET DEMO — Embed on any e-commerce site
      </div>

      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white/95 backdrop-blur-sm z-30">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                <Scan className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                TryOn Widget
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              {["Products", "Avatar", "Analytics", "Chat"].map((label) => (
                <button
                  key={label}
                  onClick={() => setActiveTab(label.toLowerCase())}
                  className={`text-sm font-medium transition-colors ${
                    activeTab === label.toLowerCase()
                      ? "text-indigo-600"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="text-gray-600 hover:text-indigo-600">
                <Search className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-600 hover:text-indigo-600">
                <Heart className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-600 hover:text-indigo-600 relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-indigo-600 text-white text-[10px] rounded-full flex items-center justify-center">
                  2
                </span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-7xl mx-auto">
        {/* Mobile Tab Bar */}
        <div className="md:hidden px-4 pt-4">
          <TabsList className="w-full bg-gray-100">
            <TabsTrigger value="products" className="flex-1 text-xs">Products</TabsTrigger>
            <TabsTrigger value="avatar" className="flex-1 text-xs">Avatar</TabsTrigger>
            <TabsTrigger value="analytics" className="flex-1 text-xs">Analytics</TabsTrigger>
            <TabsTrigger value="chat" className="flex-1 text-xs">Chat</TabsTrigger>
          </TabsList>
        </div>

        {/* ===== PRODUCTS + TRY-ON TAB ===== */}
        <TabsContent value="products" className="px-6 py-8">
          {/* Hero */}
          <div className="mb-10 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">Shop & Try On Instantly</h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Browse products, select your size, and see how they look on your personalized avatar — all without leaving the page.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tryOnWidgetProducts.map((product) => (
              <Card
                key={product.id}
                className={`group border overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  selectedProduct.id === product.id ? "ring-2 ring-indigo-500" : "border-gray-200"
                }`}
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-sm">
                    <Heart className="w-4 h-4 text-gray-600" />
                  </button>
                  {selectedProduct.id === product.id && (
                    <div className="absolute bottom-3 left-3 right-3 flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs shadow-lg"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowTryOnModal(true);
                        }}
                      >
                        <Scan className="w-3.5 h-3.5 mr-1.5" />
                        Try On
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-white/90 backdrop-blur-sm hover:bg-white text-gray-800 text-xs shadow-lg"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs text-indigo-600 font-medium mb-1">{product.brand}</p>
                  <h3 className="font-semibold text-sm text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-xs text-gray-500 mb-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-gray-900">${product.price}</span>
                    <div className="flex gap-1">
                      {product.sizes.slice(0, 4).map((size) => (
                        <span key={size} className="text-[10px] px-1.5 py-0.5 border border-gray-200 rounded text-gray-500">
                          {size}
                        </span>
                      ))}
                      {product.sizes.length > 4 && (
                        <span className="text-[10px] px-1.5 py-0.5 text-gray-400">+{product.sizes.length - 4}</span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ===== AVATAR CREATION TAB ===== */}
        <TabsContent value="avatar" className="px-6 py-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">Create Your Avatar</h2>
              <p className="text-gray-500 max-w-md mx-auto">
                Build a personalized digital twin for the most accurate virtual try-on experience.
              </p>
            </div>

            {/* Avatar Creation Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {[
                {
                  icon: Camera,
                  title: "Upload a Photo",
                  desc: "Take or upload a full-body photo in form-fitting clothing for best results.",
                  color: "from-violet-500 to-purple-600",
                },
                {
                  icon: Ruler,
                  title: "Set Measurements",
                  desc: "Enter your height, body type, and optional measurements for precision fit.",
                  color: "from-indigo-500 to-blue-600",
                },
                {
                  icon: Eye,
                  title: "Preview & Try On",
                  desc: "See yourself in any product with realistic drape and fit simulation.",
                  color: "from-blue-500 to-cyan-600",
                },
              ].map((step, idx) => (
                <Card key={idx} className="border border-gray-200 overflow-hidden group hover:shadow-md transition-all">
                  <CardContent className="p-6 text-center">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Avatar Builder Inline */}
            <Card className="border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-600" />
                Quick Avatar Setup
              </h3>

              <div className="space-y-5">
                {/* Body Type */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Body Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {bodyTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setSelectedBodyType(type.id)}
                        className={`p-3 rounded-xl border-2 text-center transition-all ${
                          selectedBodyType === type.id
                            ? "border-indigo-500 bg-indigo-50"
                            : "border-gray-200 hover:border-indigo-300"
                        }`}
                      >
                        <p className="font-semibold text-sm text-gray-900">{type.label}</p>
                        <p className="text-xs text-gray-500">{type.icon}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Height */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Height Range</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {heights.map((h) => (
                      <button
                        key={h.id}
                        onClick={() => setSelectedHeight(h.id)}
                        className={`p-3 rounded-xl border-2 text-center transition-all ${
                          selectedHeight === h.id
                            ? "border-indigo-500 bg-indigo-50"
                            : "border-gray-200 hover:border-indigo-300"
                        }`}
                      >
                        <p className="font-semibold text-sm text-gray-900">{h.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Photo Upload */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Full Body Photo <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <label className="flex items-center justify-center gap-2 p-6 rounded-xl border-2 border-dashed border-gray-300 hover:border-indigo-400 cursor-pointer transition-colors bg-gray-50 hover:bg-indigo-50/50">
                    <Upload className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-500">Click to upload a photo</span>
                    <input type="file" accept="image/*" className="hidden" />
                  </label>
                </div>

                {/* Generate Button */}
                <Button
                  onClick={handleStartTryOn}
                  disabled={!selectedBodyType || !selectedHeight}
                  className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white py-6 text-base font-semibold"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate My Avatar
                </Button>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* ===== ANALYTICS DASHBOARD TAB ===== */}
        <TabsContent value="analytics" className="px-6 py-8">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-3">Analytics Dashboard</h2>
            <p className="text-gray-500">AI-powered insights from virtual try-on interactions.</p>
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Try-On Sessions", value: "12,847", change: "+18.3%", up: true, icon: Users },
              { label: "Conversion Rate", value: "71.4%", change: "+6.2%", up: true, icon: BarChart3 },
              { label: "Avg Order Value", value: "$142", change: "+11.5%", up: true, icon: ShoppingBag },
              { label: "Return Rate", value: "6.1%", change: "-4.8%", up: false, icon: Repeat },
            ].map((metric, idx) => (
              <Card key={idx} className="border border-gray-100 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">{metric.label}</span>
                    <metric.icon className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                  <div className={`flex items-center gap-1 text-xs ${metric.up ? "text-green-600" : "text-green-600"}`}>
                    {metric.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {metric.change}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Fit Confidence */}
            <Card className="border border-gray-100 shadow-sm">
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-pink-500" />
                  <CardTitle className="text-sm font-semibold text-gray-900">Fit Confidence Score</CardTitle>
                </div>
                <p className="text-[10px] text-gray-500">Emotional confidence prediction</p>
              </CardHeader>
              <CardContent className="p-4 pt-2 space-y-3">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-600">Overall FCS</p>
                    <p className="text-2xl font-bold text-indigo-600">82%</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-pink-400 opacity-50" />
                </div>
                {[
                  { sku: "SCULPT-TANK", score: 94, level: "Very High" },
                  { sku: "POCKET-LEGGING", score: 89, level: "High" },
                  { sku: "CLOUD-HOODIE", score: 76, level: "Moderate" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-xs text-gray-700">{item.sku}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-indigo-600">{item.score}%</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded ${
                          item.level === "Very High"
                            ? "bg-green-100 text-green-700"
                            : item.level === "High"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {item.level}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Size Recommendation Accuracy */}
            <Card className="border border-gray-100 shadow-sm">
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-indigo-500" />
                  <CardTitle className="text-sm font-semibold text-gray-900">Size Recommendation</CardTitle>
                </div>
                <p className="text-[10px] text-gray-500">AI size prediction accuracy</p>
              </CardHeader>
              <CardContent className="p-4 pt-2 space-y-3">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-600">Accuracy</p>
                    <p className="text-2xl font-bold text-indigo-600">93.7%</p>
                  </div>
                  <Brain className="w-8 h-8 text-indigo-400 opacity-50" />
                </div>
                {[
                  { category: "Tops", accuracy: "95.2%", returns: "3.1%" },
                  { category: "Bottoms", accuracy: "91.8%", returns: "5.4%" },
                  { category: "Dresses", accuracy: "94.1%", returns: "4.2%" },
                ].map((row, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-xs text-gray-700">{row.category}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium text-green-600">{row.accuracy}</span>
                      <span className="text-[10px] text-gray-400">Return: {row.returns}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Body Type Distribution */}
            <Card className="border border-gray-100 shadow-sm">
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-violet-500" />
                  <CardTitle className="text-sm font-semibold text-gray-900">Body Type Insights</CardTitle>
                </div>
                <p className="text-[10px] text-gray-500">User body distribution & preferences</p>
              </CardHeader>
              <CardContent className="p-4 pt-2 space-y-3">
                {[
                  { type: "Athletic", pct: 34, color: "bg-indigo-500" },
                  { type: "Curvy", pct: 28, color: "bg-violet-500" },
                  { type: "Petite", pct: 22, color: "bg-pink-500" },
                  { type: "Plus", pct: 16, color: "bg-purple-500" },
                ].map((row, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-700">{row.type}</span>
                      <span className="text-xs font-medium text-gray-900">{row.pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full ${row.color} rounded-full transition-all`} style={{ width: `${row.pct}%` }} />
                    </div>
                  </div>
                ))}
                <div className="p-2 bg-violet-50 rounded text-[10px] text-violet-800">
                  <strong>AI Insight:</strong> Athletic body types show 23% higher try-on engagement and 40% higher conversion than average.
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ===== CHAT TAB ===== */}
        <TabsContent value="chat" className="px-6 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">AI Style Assistant</h2>
              <p className="text-gray-500">Get personalized recommendations, sizing help, and outfit suggestions.</p>
            </div>

            <Card className="border border-gray-200 overflow-hidden">
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Style Assistant</h3>
                    <p className="text-xs text-white/80">Powered by AI — always online</p>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="h-[400px] overflow-y-auto p-4 space-y-4 bg-gray-50">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-indigo-600 text-white rounded-br-md"
                          : "bg-white border border-gray-200 text-gray-800 rounded-bl-md shadow-sm"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Suggestions */}
              <div className="px-4 py-2 border-t border-gray-100 bg-white flex gap-2 overflow-x-auto">
                {["What size should I get?", "Suggest an outfit", "Compare fabrics"].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setChatInput(suggestion);
                    }}
                    className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-gray-200 flex gap-2 bg-white">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleChatSend()}
                  placeholder="Ask about sizing, style, or recommendations..."
                  className="border-gray-200 focus-visible:ring-indigo-500"
                />
                <Button onClick={handleChatSend} size="icon" className="bg-indigo-600 hover:bg-indigo-700 flex-shrink-0">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Try-On Modal */}
      <Dialog open={showTryOnModal} onOpenChange={setShowTryOnModal}>
        <DialogContent className="max-w-md bg-white text-gray-900">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold flex items-center gap-2">
              <Scan className="w-5 h-5 text-indigo-600" />
              Try On: {selectedProduct.name}
            </DialogTitle>
          </DialogHeader>

          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg mb-4">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-16 h-20 object-cover rounded"
            />
            <div>
              <p className="font-semibold text-sm">{selectedProduct.name}</p>
              <p className="text-xs text-gray-500">{selectedProduct.brand} — ${selectedProduct.price}</p>
              <p className="text-xs text-gray-400">{selectedProduct.color}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Body Type</label>
              <div className="grid grid-cols-2 gap-2">
                {bodyTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedBodyType(type.id)}
                    className={`p-2.5 rounded-lg border-2 text-center transition-all ${
                      selectedBodyType === type.id
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-gray-200 hover:border-indigo-300"
                    }`}
                  >
                    <p className="font-semibold text-xs">{type.label}</p>
                    <p className="text-[10px] text-gray-500">{type.icon}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Height</label>
              <div className="grid grid-cols-2 gap-2">
                {heights.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setSelectedHeight(h.id)}
                    className={`p-2.5 rounded-lg border-2 text-center transition-all ${
                      selectedHeight === h.id
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-gray-200 hover:border-indigo-300"
                    }`}
                  >
                    <p className="font-semibold text-xs">{h.label}</p>
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleStartTryOn}
              disabled={!selectedBodyType || !selectedHeight}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white py-5"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Launch Virtual Try-On
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Floating Chat Toggle (visible on non-chat tabs) */}
      {activeTab !== "chat" && (
        <Button
          onClick={() => setChatOpen(!chatOpen)}
          className="fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full shadow-lg bg-indigo-600 hover:bg-indigo-700 text-white"
          size="icon"
        >
          {chatOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        </Button>
      )}

      {/* Floating Mini Chat */}
      {chatOpen && activeTab !== "chat" && (
        <Card className="fixed bottom-20 left-6 z-50 w-80 shadow-xl border border-gray-200 animate-in slide-in-from-bottom-4">
          <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-3 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm font-semibold">Style Assistant</span>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-white/80 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="h-64 overflow-y-auto p-3 space-y-3 bg-gray-50">
            {chatMessages.slice(-4).map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] p-2.5 rounded-xl text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-sm"
                      : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t flex gap-2">
            <Input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleChatSend()}
              placeholder="Ask me anything..."
              className="text-xs h-8 border-gray-200"
            />
            <Button onClick={handleChatSend} size="icon" className="bg-indigo-600 hover:bg-indigo-700 h-8 w-8 flex-shrink-0">
              <Send className="w-3 h-3" />
            </Button>
          </div>
        </Card>
      )}

      {/* Embeddable Try-On Widget (bottom-right FAB) */}
      <EmbeddableTryOnWidget
        productUrl={`https://fitform.com/products/${selectedProduct.name.toLowerCase().replace(/\s+/g, "-")}`}
        productName={selectedProduct.name}
        productImage={selectedProduct.image}
      />
    </div>
  );
};

export default TryOnWidgetDemo;
