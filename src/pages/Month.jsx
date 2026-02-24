import { useGetWeatherQuery } from "../services/weatherApi";
import WeatherCard from "../components/WeatherCard";

const Month = () => {
  const { data, isLoading, error } = useGetWeatherQuery();

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка загрузки</p>;

  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {data.daily.time.map((date, index) => (
        <WeatherCard
          key={date}
          date={date}
          max={data.daily.temperature_2m_max[index]}
          min={data.daily.temperature_2m_min[index]}
        />
      ))}
    </div>
  );
};

export default Month;