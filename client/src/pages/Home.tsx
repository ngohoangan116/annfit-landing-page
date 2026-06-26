import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Dumbbell, Users, Apple } from "lucide-react";
import { useState } from "react";

/**
 * Annfit Landing Page - Champion's Gold Design
 * Design Philosophy: Luxury Minimalism with Professional Athletics
 * Color Scheme: Gold (#D4AF37), Black (#1A1A1A), White (#FFFFFF)
 * Typography: Playfair Display (headings), Inter (body)
 */

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Cảm ơn bạn đã liên hệ! Tôi sẽ phản hồi sớm nhất.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img
              src="/manus-storage/annfit-logo_1a8b0325.png"
              alt="Annfit Logo"
              className="h-10 w-10"
            />
            <span className="text-xl font-bold text-foreground">Annfit</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground hover:text-primary transition">
              Dịch vụ
            </a>
            <a href="#testimonials" className="text-foreground hover:text-primary transition">
              Bằng chứng
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition">
              Liên hệ
            </a>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Bắt đầu ngay
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
                  🏆 Men's Physique Athlete
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Từ Nỗ Lực Đến Thành Tích
              </h1>
              <p className="text-lg text-muted-foreground max-w-md">
                Huấn luyện viên cá nhân chuyên nghiệp với kinh nghiệm từ các giải đấu Men's Physique quốc tế. Tôi giúp bạn đạt được thân hình mơ ước thông qua coaching trực tiếp và online.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Liên hệ ngay
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10"
                >
                  Xem thêm
                </Button>
              </div>
              <div className="flex gap-8 pt-8 border-t border-border">
                <div>
                  <p className="text-2xl font-bold text-primary">2.5K+</p>
                  <p className="text-sm text-muted-foreground">Người theo dõi</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">100+</p>
                  <p className="text-sm text-muted-foreground">Học viên huấn luyện</p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-lg"></div>
              <img
                src="/manus-storage/annfit-hero-banner_fc05fb8c.png"
                alt="Annfit - Professional Athlete"
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">Vàng 🎖️</p>
              <p className="font-semibold">Men's Physique Novice Class 4</p>
              <p className="text-sm text-muted-foreground">Giải đấu chuyên nghiệp</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">Bạc 🥈</p>
              <p className="font-semibold">Men's Physique Open Class 2</p>
              <p className="text-sm text-muted-foreground">Giải đấu quốc tế</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">10+</p>
              <p className="font-semibold">Năm kinh nghiệm</p>
              <p className="text-sm text-muted-foreground">Huấn luyện chuyên nghiệp</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Dịch vụ Huấn luyện
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tôi cung cấp các dịch vụ huấn luyện chuyên nghiệp được tùy chỉnh theo nhu cầu của bạn
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1: Online Coaching */}
            <Card className="p-8 border-t-4 border-t-primary hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Coaching Online</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Chương trình huấn luyện cá nhân hóa qua ứng dụng. Phù hợp cho học sinh, sinh viên và người đi làm muốn tập luyện linh hoạt.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li>✓ Lộ trình tập luyện tùy chỉnh</li>
                <li>✓ Hướng dẫn dinh dưỡng chi tiết</li>
                <li>✓ Hỗ trợ qua ứng dụng 24/7</li>
                <li>✓ Theo dõi tiến độ hàng tuần</li>
              </ul>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Tìm hiểu thêm
              </Button>
            </Card>

            {/* Service 2: Personal Training */}
            <Card className="p-8 border-t-4 border-t-primary hover:shadow-lg transition-shadow md:scale-105">
              <div className="mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Dumbbell className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Personal Training</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Huấn luyện trực tiếp với lộ trình chuyên nghiệp. Hướng dẫn kỹ thuật chi tiết và động viên trực tiếp.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li>✓ Hướng dẫn kỹ thuật chi tiết</li>
                <li>✓ Lộ trình tập luyện cá nhân</li>
                <li>✓ Động viên và hỗ trợ trực tiếp</li>
                <li>✓ Điều chỉnh theo tiến độ</li>
              </ul>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Đặt lịch ngay
              </Button>
            </Card>

            {/* Service 3: Nutrition */}
            <Card className="p-8 border-t-4 border-t-primary hover:shadow-lg transition-shadow">
              <div className="mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Apple className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Tư vấn Dinh dưỡng</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Xây dựng chế độ ăn uống lành mạnh phù hợp với mục tiêu thể hình của bạn. Hướng dẫn chi tiết về macro và micro nutrients.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li>✓ Phân tích nhu cầu dinh dưỡng</li>
                <li>✓ Lên kế hoạch ăn uống cá nhân</li>
                <li>✓ Hướng dẫn lựa chọn thực phẩm</li>
                <li>✓ Hỗ trợ điều chỉnh liên tục</li>
              </ul>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Tư vấn miễn phí
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-20 bg-muted/50"
        style={{
          backgroundImage: `url('/manus-storage/annfit-testimonial-bg_937eaefa.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Bằng chứng xã hội
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Những lời nhận xét từ học viên và bạn bè về công việc của tôi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <Card className="p-6 bg-white/95 backdrop-blur">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">HB</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Hervé Barry</p>
                  <p className="text-sm text-muted-foreground">Người theo dõi</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "BRAVO à toi. L'effort fini par payer un jour, pas toujours tout de suite, mais ça vient. Même mère salaire..."
              </p>
            </Card>

            {/* Testimonial 2 */}
            <Card className="p-6 bg-white/95 backdrop-blur">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">NH</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Nguyễn Hoàng Ngọc</p>
                  <p className="text-sm text-muted-foreground">Học viên</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "Tốt quá em ơi 💪💪 Anh là người huấn luyện rất chuyên nghiệp và tận tâm."
              </p>
            </Card>

            {/* Testimonial 3 */}
            <Card className="p-6 bg-white/95 backdrop-blur">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">LT</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Lê Trọng</p>
                  <p className="text-sm text-muted-foreground">Học viên</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "Tự lực, quá giỏi anh ơi. Anh là một huấn luyện viên đáng tin cậy và luôn sẵn lòng giúp đỡ."
              </p>
            </Card>

            {/* Testimonial 4 */}
            <Card className="p-6 bg-white/95 backdrop-blur">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">TH</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Thành Thu Hoàng</p>
                  <p className="text-sm text-muted-foreground">Học viên</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "Chúc mừng em nhé! Anh đã giúp tôi đạt được mục tiêu thể hình của mình. Rất cảm ơn anh."
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Liên hệ với tôi
                </h2>
                <p className="text-lg text-muted-foreground">
                  Bạn có câu hỏi? Tôi sẵn lòng trả lời và giúp bạn bắt đầu hành trình của mình.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground">hoangan@annfit.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Điện thoại</p>
                    <p className="text-muted-foreground">+84 (0) 123 456 789</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Địa chỉ</p>
                    <p className="text-muted-foreground">
                      Nha Trang, Khánh Hòa, Việt Nam
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">
                  Theo dõi tôi trên mạng xã hội:
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com/hoangan.9x"
                    className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition"
                  >
                    <span className="text-sm font-bold text-primary">IG</span>
                  </a>
                  <a
                    href="https://facebook.com/Annfit0fficial"
                    className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition"
                  >
                    <span className="text-sm font-bold text-primary">FB</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="p-8 border-t-4 border-t-primary">
                <form name="contact" method="POST" data-netlify="true" onSubmit={handleFormSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Tên của bạn
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Nhập tên của bạn"
                      className="bg-muted/50 border-border"
                      required
                    />
                  </div>
                  <input type="hidden" name="form-name" value="contact" />

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="Nhập email của bạn"
                      className="bg-muted/50 border-border"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Tin nhắn
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleFormChange}
                      placeholder="Viết tin nhắn của bạn..."
                      className="bg-muted/50 border-border resize-none"
                      rows={5}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-base font-semibold transition-transform hover:scale-105"
                  >
                    Gửi tin nhắn
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Netlify sẽ gửi email thông báo khi bạn submit form
                  </p>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img
                  src="/manus-storage/annfit-logo_1a8b0325.png"
                  alt="Annfit Logo"
                  className="h-8 w-8"
                />
                <span className="font-bold">Annfit</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Huấn luyện viên cá nhân chuyên nghiệp, giúp bạn đạt được thân hình mơ ước.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Dịch vụ</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#services" className="hover:text-primary transition">
                    Coaching Online
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition">
                    Personal Training
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition">
                    Tư vấn Dinh dưỡng
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Liên kết</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Về tôi
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-primary transition">
                    Bằng chứng
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-primary transition">
                    Liên hệ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Theo dõi</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="https://instagram.com/hoangan.9x"
                    className="hover:text-primary transition"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com/Annfit0fficial"
                    className="hover:text-primary transition"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; 2026 Annfit. Tất cả các quyền được bảo lưu. | Thiết kế bởi Manus
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
