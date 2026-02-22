const withLogger = (Component: React.FC) => {
  return () => {
    console.log("Component rendered");
    return <Component />;
  };
};

export default withLogger;
