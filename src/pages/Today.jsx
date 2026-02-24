import { useGetWeatherQuery } from "../services/weatherApi";
import WeatherCard from "../components/WeatherCard";

const Today = () => {
  const { data, isLoading, error } = useGetWeatherQuery();

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка загрузки</p>;

  return (
    <WeatherCard
      date={data.daily.time[0]}
      max={data.daily.temperature_2m_max[0]}
      min={data.daily.temperature_2m_min[0]}
    />
  );
};

export default Today;