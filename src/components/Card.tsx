type CardProps = {
  title: string;
  value: string | number;
};

const Card = ({ title, value }: CardProps) => {
  return (
    <div style={{ border: "1px solid #ddd", padding: "10px", width: "120px" }}>
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
};

export default Card;
