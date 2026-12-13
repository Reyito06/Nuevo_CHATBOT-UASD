 } catch (error) {
    console.error("Error:", error.message);

    res.status(500).json({
      error: "Ocurrió un error al consultar la inteligencia artificial. Revisa la configuración de la API."
    });
  }
});

cargarEstatuto()
  .then(() => {
    app.listen(PORT, () => {
      console.log("Chatbot UASD funcionando en:");
      console.log("http://localhost:" + PORT);
    });
  })
  .catch(error => {
    console.error("No se pudo iniciar:", error.message);
  });