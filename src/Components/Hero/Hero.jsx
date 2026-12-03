import CategoryMenu from "./CategoryMenu";
import HeroContent from "./HeroContent";
import HeroMedia from "./HeroMedia";

// Reuse the event photography URL already used elsewhere in the application.
const heroImage = "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1600&q=85";

function Hero({ categories = [], equipmentCount = "—" }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <div className="grid gap-4 lg:grid-cols-[250px_1fr]">
        <CategoryMenu categories={categories} />

        <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-line sm:min-h-[400px]">
          <HeroMedia image={heroImage} equipmentCount={equipmentCount} />
          <HeroContent
            label="Прокат для мероприятий"
            title="Оборудование для"
            accent="вашего события"
            description="Звук, свет, сцена и мебель для свадеб, концертов и корпоративов. Проверенная техника, понятные сроки и онлайн-бронирование."
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
