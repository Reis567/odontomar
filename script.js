/**
 * ODONTOMAR - Landing Page Scripts
 * Funcionalidades:
 * - Modal de pré-atendimento
 * - Menu mobile
 * - Header scroll effect
 * - Formulário de pré-atendimento multi-step
 * - Geração de mensagem WhatsApp
 * - Smooth scroll
 * - Animações ao scroll
 * - Máscara de telefone
 */

document.addEventListener('DOMContentLoaded', function() {
    // ===== ELEMENTOS =====
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const modal = document.getElementById('preAttendanceModal');
    const modalOverlay = modal.querySelector('.modal-overlay');
    const modalClose = modal.querySelector('.modal-close');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const form = document.getElementById('preAttendanceForm');
    const steps = document.querySelectorAll('.form-step');
    const btnPrev = document.querySelector('.btn-prev');
    const btnNext = document.querySelector('.btn-next');
    const btnSubmit = document.querySelector('.btn-submit');
    const progressFill = document.querySelector('.progress-fill');
    const currentStepEl = document.getElementById('currentStep');
    const phoneInput = document.getElementById('telefone');
    const backToTopBtn = document.getElementById('backToTop');

    let currentStep = 1;
    const totalSteps = 6;

    // ===== MODAL =====
    function openModal() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        // Reset form
        resetForm();
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function resetForm() {
        form.reset();
        currentStep = 1;
        updateStep(currentStep);

        // Remove visual feedback de seleção
        document.querySelectorAll('.option-card input').forEach(input => {
            input.checked = false;
        });
    }

    // Abrir modal
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });

    // Fechar modal
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Fechar com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // ===== MENU MOBILE =====
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    // Fechar menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';

            // Atualizar link ativo
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ===== HEADER SCROLL EFFECT & BACK TO TOP =====
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        // Header effect
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top button
        if (currentScroll > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }

        lastScroll = currentScroll;
    });

    // Back to top click
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const target = document.querySelector(targetId);

            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== ATUALIZAR LINK ATIVO NO SCROLL =====
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        const scrollPosition = window.scrollY + header.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);

    // ===== MÁSCARA DE TELEFONE =====
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');

            if (value.length > 11) {
                value = value.slice(0, 11);
            }

            if (value.length > 0) {
                value = '(' + value;
            }
            if (value.length > 3) {
                value = value.slice(0, 3) + ') ' + value.slice(3);
            }
            if (value.length > 10) {
                value = value.slice(0, 10) + '-' + value.slice(10);
            }

            e.target.value = value;
        });
    }

    // ===== FORMULÁRIO MULTI-STEP =====
    function updateStep(step) {
        // Esconder todos os steps
        steps.forEach(s => s.classList.remove('active'));

        // Mostrar step atual
        const activeStep = document.querySelector(`[data-step="${step}"]`);
        if (activeStep) {
            activeStep.classList.add('active');
        }

        // Atualizar progress
        const progress = (step / totalSteps) * 100;
        progressFill.style.width = `${progress}%`;
        currentStepEl.textContent = step;

        // Mostrar/esconder botões
        btnPrev.style.display = step === 1 ? 'none' : 'inline-flex';
        btnNext.style.display = step === totalSteps ? 'none' : 'inline-flex';
        btnSubmit.style.display = step === totalSteps ? 'inline-flex' : 'none';
    }

    function validateStep(step) {
        const currentStepEl = document.querySelector(`[data-step="${step}"]`);

        if (step < 6) {
            // Validar se uma opção foi selecionada
            const selectedOption = currentStepEl.querySelector('input[type="radio"]:checked');
            if (!selectedOption) {
                // Adicionar feedback visual
                const options = currentStepEl.querySelectorAll('.option-content');
                options.forEach(opt => {
                    opt.style.borderColor = '#E8823C';
                    setTimeout(() => {
                        opt.style.borderColor = '';
                    }, 500);
                });
                return false;
            }
        } else {
            // Validar campos de texto
            const nome = document.getElementById('nome');
            const telefone = document.getElementById('telefone');

            if (!nome.value.trim()) {
                nome.style.borderColor = '#E8823C';
                nome.focus();
                setTimeout(() => {
                    nome.style.borderColor = '';
                }, 500);
                return false;
            }

            if (!telefone.value.trim() || telefone.value.length < 14) {
                telefone.style.borderColor = '#E8823C';
                telefone.focus();
                setTimeout(() => {
                    telefone.style.borderColor = '';
                }, 500);
                return false;
            }
        }

        return true;
    }

    // Avançar step automaticamente ao selecionar opção
    document.querySelectorAll('.option-card input').forEach(input => {
        input.addEventListener('change', function() {
            // Aguardar animação visual
            setTimeout(() => {
                if (currentStep < totalSteps) {
                    currentStep++;
                    updateStep(currentStep);
                }
            }, 300);
        });
    });

    // Botão próximo
    btnNext.addEventListener('click', function() {
        if (validateStep(currentStep)) {
            currentStep++;
            updateStep(currentStep);
        }
    });

    // Botão anterior
    btnPrev.addEventListener('click', function() {
        if (currentStep > 1) {
            currentStep--;
            updateStep(currentStep);
        }
    });

    // Submit do formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (!validateStep(currentStep)) {
            return;
        }

        // Coletar dados do formulário
        const tratamento = document.querySelector('input[name="tratamento"]:checked')?.value || '';
        const primeiraConsulta = document.querySelector('input[name="primeira_consulta"]:checked')?.value || '';
        const periodo = document.querySelector('input[name="periodo"]:checked')?.value || '';
        const dataPreferencial = document.querySelector('input[name="data_preferencial"]:checked')?.value || '';
        const origem = document.querySelector('input[name="origem"]:checked')?.value || '';
        const nome = document.getElementById('nome').value.trim();
        const telefone = document.getElementById('telefone').value.trim();

        // Gerar mensagem para WhatsApp
        const mensagem = `Olá, meu nome é *${nome}*.
Gostaria de agendar *${tratamento}*.
É minha primeira consulta: *${primeiraConsulta}*.
Prefiro atendimento no período da *${periodo}*.
Disponibilidade: *${dataPreferencial}*.
Como conheci a clínica: *${origem}*.

Meu telefone para contato: ${telefone}

_Mensagem enviada pelo site da Odontomar_`;

        // Codificar mensagem para URL
        const mensagemCodificada = encodeURIComponent(mensagem);

        // Número do WhatsApp
        const whatsappNumber = '5521994185228';

        // Abrir WhatsApp
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${mensagemCodificada}`;

        // Fechar modal
        closeModal();

        // Abrir em nova aba
        window.open(whatsappUrl, '_blank');
    });

    // ===== ANIMAÇÕES AO SCROLL =====
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Adicionar classe fade-in aos elementos
    const animatedElements = document.querySelectorAll(
        '.trust-card, .treatment-card, .review-card, .about-feature, .contact-card'
    );

    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // ===== TRATAMENTOS HOVER EFFECT =====
    const treatmentCards = document.querySelectorAll('.treatment-card');

    treatmentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // ===== FECHAR MENU AO CLICAR FORA =====
    document.addEventListener('click', function(e) {
        if (nav.classList.contains('active')) {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    // ===== PERFORMANCE: THROTTLE SCROLL =====
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Aplicar throttle ao scroll
    window.addEventListener('scroll', throttle(updateActiveLink, 100));

    // ===== FAQ BUSCA INTELIGENTE =====
    const faqSearch = document.getElementById('faqSearch');
    const faqSearchClear = document.getElementById('faqSearchClear');
    const faqSearchHint = document.getElementById('faqSearchHint');
    const faqList = document.getElementById('faqList');
    const faqItems = document.querySelectorAll('.faq-item');
    const faqNoResults = document.getElementById('faqNoResults');

    // Função para remover acentos
    function removeAccents(str) {
        return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    // Toggle FAQ item
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Fechar outros items
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                }
            });
            // Toggle atual
            item.classList.toggle('active');
        });
    });

    // Busca inteligente
    if (faqSearch) {
        faqSearch.addEventListener('input', function(e) {
            const query = removeAccents(e.target.value.toLowerCase().trim());

            // Mostrar/esconder botão limpar
            if (query.length > 0) {
                faqSearchClear.classList.add('visible');
            } else {
                faqSearchClear.classList.remove('visible');
            }

            // Se query vazia, mostrar todos
            if (query === '') {
                faqItems.forEach(item => {
                    item.classList.remove('hidden', 'highlight');
                });
                faqNoResults.classList.remove('visible');
                faqSearchHint.textContent = '';
                return;
            }

            let visibleCount = 0;
            let bestMatch = null;
            let bestScore = 0;

            faqItems.forEach(item => {
                const keywords = removeAccents(item.dataset.keywords.toLowerCase());
                const questionText = removeAccents(item.querySelector('.faq-question span').textContent.toLowerCase());
                const answerText = removeAccents(item.querySelector('.faq-answer p').textContent.toLowerCase());

                // Calcular score de relevância
                let score = 0;
                const queryWords = query.split(/\s+/);

                queryWords.forEach(word => {
                    if (word.length < 2) return;

                    // Match exato em keywords = maior peso
                    if (keywords.includes(word)) {
                        score += 3;
                    }
                    // Match em pergunta
                    if (questionText.includes(word)) {
                        score += 2;
                    }
                    // Match em resposta
                    if (answerText.includes(word)) {
                        score += 1;
                    }
                });

                if (score > 0) {
                    item.classList.remove('hidden');
                    visibleCount++;

                    if (score > bestScore) {
                        bestScore = score;
                        bestMatch = item;
                    }
                } else {
                    item.classList.add('hidden');
                }

                item.classList.remove('highlight');
            });

            // Destacar melhor resultado
            if (bestMatch && query.length >= 3) {
                bestMatch.classList.add('highlight');
                // Abrir automaticamente a melhor resposta
                bestMatch.classList.add('active');
                faqSearchHint.textContent = 'Encontramos a resposta mais relevante para você';
            } else if (visibleCount > 0) {
                faqSearchHint.textContent = `${visibleCount} resultado${visibleCount > 1 ? 's' : ''} encontrado${visibleCount > 1 ? 's' : ''}`;
            } else {
                faqSearchHint.textContent = '';
            }

            // Mostrar mensagem de nenhum resultado
            if (visibleCount === 0) {
                faqNoResults.classList.add('visible');
            } else {
                faqNoResults.classList.remove('visible');
            }
        });

        // Limpar busca
        faqSearchClear.addEventListener('click', function() {
            faqSearch.value = '';
            faqSearchClear.classList.remove('visible');
            faqSearchHint.textContent = '';
            faqItems.forEach(item => {
                item.classList.remove('hidden', 'highlight', 'active');
            });
            faqNoResults.classList.remove('visible');
            faqSearch.focus();
        });
    }

    // ===== INICIALIZAÇÃO =====
    updateStep(1);
    updateActiveLink();

    console.log('Odontomar - Landing Page carregada com sucesso!');
});
