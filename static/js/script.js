      const setaAnteriorProjeto = document.getElementById('seta-anterior-projeto');
      const setaProximoProjeto = document.getElementById('seta-proximo-projeto');
      const gradeProjetos = document.getElementById('grade-projetos');

      setaProximoProjeto.addEventListener('click', () => {
        const ultimoProjeto = gradeProjetos.scrollWidth - gradeProjetos.clientWidth;

        if (gradeProjetos.scrollLeft >= ultimoProjeto - 8) {
          gradeProjetos.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          gradeProjetos.scrollBy({ left: gradeProjetos.clientWidth * 0.75, behavior: 'smooth' });
        }
      });

      setaAnteriorProjeto.addEventListener('click', () => {
        const ultimoProjeto = gradeProjetos.scrollWidth - gradeProjetos.clientWidth;

        if (gradeProjetos.scrollLeft <= 8) {
          gradeProjetos.scrollTo({ left: ultimoProjeto, behavior: 'smooth' });
        } else {
          gradeProjetos.scrollBy({ left: -gradeProjetos.clientWidth * 0.75, behavior: 'smooth' });
        }
      });