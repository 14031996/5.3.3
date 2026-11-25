import { Container, Paper, Text, Title } from "@mantine/core";

export const AboutPage = () => {
  return (
    <Container size={700} py="lg">
      <Paper p="lg" radius="md">
        <Title order={1}>ИВАН ВАСИЛЬЕВИЧ</Title>
        <Text mt="sm">
          Привет! Я изучаю frontend-разработку и делаю учебные проекты на React
          и TypeScript. В этом проекте я использую Redux Toolkit, React Router и
          Mantine.
        </Text>
      </Paper>
    </Container>
  );
};
