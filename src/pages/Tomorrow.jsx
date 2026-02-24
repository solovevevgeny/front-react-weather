import { useGetWeatherQuery } from "../services/weatherApi";
import WeatherCard from "../components/WeatherCard";

const Tomorrow = () => {
  const { data, isLoading, error } = useGetWeatherQuery();

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка загрузки</p>;

  return (
    <WeatherCard
      date={data.daily.time[1]}
      max={data.daily.temperature_2m_max[1]}
      min={data.daily.temperature_2m_min[1]}
    />
  );
};

export default Tomorrow;