const { useState, useEffect } = React;

// Syllabus data structure for both exams
const EXAM_SYLLABUS = {
    NEET: {
        "Class 11": {
            Physics: [
                "Vectors",
                "Units and Measurements",
                "Motion in a Straight Line",
                "Motion in a Plane",
                "Laws of Motion",
                "Work, Energy and Power",
                "Rotational Motion",
                "Gravitation",
                "Mechanical Properties of Solids",
                "Mechanical Properties of Fluids",
                "Thermal Properties of Matter",
                "Thermodynamics",
                "Kinetic Theory",
                "Oscillations",
                "Waves"
            ],
            "Physical Chemistry": [
                "Some Basic Concepts of Chemistry",
                "Structure of atom",
                "States of Matter",
                "Thermodynamics",
                "Redox Reactions",
                "Chemical equilibrium",
                "Ionic equilibrium"
            ],
            "Organic Chemistry": [
                "Some Basic principles and Techniques (IUPAC Naming)",
                "Some Basic principles and Techniques (Isomerism)",
                "General organic chemistry (GOC)",
                "Purification, Characterisation, Qualitative & Quantitative",
                "Hydrocarbons"
            ],
            "Inorganic Chemistry": [
                "Classification of Elements and Periodicity in Properties",
                "Chemical Bonding and Molecular Structure",
                "The p-Block Elements"
            ],
            Botany: [
                "Cell-the unit of life",
                "Cell cycle cell division",
                "The living world",
                "Biological classification",
                "Plant kingdom",
                "Morphology of flowering plants",
                "Anatomy of flowering plants",
                "Photosynthesis in higher plants",
                "Respiration in plants",
                "Plant growth and development"
            ],
            Zoology: [
                "Structural Organisation in Animals",
                "Breathing & Exchange of Gases",
                "Body Fluids & Circulation",
                "Excretory Products & Their Elimination",
                "Locomotion & Movement",
                "Neural Control & Coordination",
                "Chemical Coordination & Integration",
                "Animal kingdom",
                "Biomolecules"
            ]
        },
        "Class 12": {
            Physics: [
                "Electric Charges and Fields",
                "Electrostatic Potential and Capacitance",
                "Current Electricity",
                "Moving Charges and Magnetism",
                "Magnetism and Matter",
                "Electromagnetic Induction",
                "Alternating Current",
                "Electromagnetic Waves",
                "Ray Optics and Optical Instruments",
                "Wave Optics",
                "Dual Nature of Radiation and Matter",
                "Atoms",
                "Nuclei",
                "Semiconductor Electronics",
                "Communication Systems"
            ],
            "Physical Chemistry": [
                "Solutions",
                "Electrochemistry",
                "Chemical Kinetics",
                "Surface Chemistry",
                "Solid State"
            ],
            "Organic Chemistry": [
                "Haloalkanes and Haloarenes",
                "Alcohols, Phenols and Ethers",
                "Aldehydes, Ketones and Carboxylic Acids",
                "Amines",
                "Biomolecules",
                "Polymers",
                "Chemistry in Everyday Life"
            ],
            "Inorganic Chemistry": [
                "General Principles and Processes of Isolation of Elements",
                "The p-Block Elements",
                "The d-Block and f-Block Elements",
                "Coordination Compounds"
            ],
            Botany: [
                "Reproduction in Organisms",
                "Sexual Reproduction in Flowering Plants",
                "Human Reproduction",
                "Reproductive Health",
                "Principles of Inheritance and Variation",
                "Molecular Basis of Inheritance",
                "Evolution",
                "Human Health and Disease",
                "Strategies for Enhancement in Food Production",
                "Microbes in Human Welfare",
                "Biotechnology Principles and Processes",
                "Biotechnology and its Applications",
                "Organisms and Populations",
                "Ecosystem",
                "Biodiversity and Conservation",
                "Environmental Issues"
            ],
            Zoology: [
                "Reproduction in Organisms",
                "Sexual Reproduction in Flowering Plants",
                "Human Reproduction",
                "Reproductive Health",
                "Principles of Inheritance and Variation",
                "Molecular Basis of Inheritance",
                "Evolution",
                "Human Health and Disease",
                "Strategies for Enhancement in Food Production",
                "Microbes in Human Welfare",
                "Biotechnology Principles and Processes",
                "Biotechnology and its Applications",
                "Organisms and Populations",
                "Ecosystem",
                "Biodiversity and Conservation",
                "Environmental Issues"
            ]
        }
    },
    JEE: {
        "Class 11": {
            Physics: [
                "Vectors",
                "Units and Measurements",
                "Motion in a Straight Line",
                "Motion in a Plane",
                "Laws of Motion",
                "Work, Energy and Power",
                "Rotational Motion",
                "Gravitation",
                "Mechanical Properties of Solids",
                "Mechanical Properties of Fluids",
                "Thermal Properties of Matter",
                "Thermodynamics",
                "Kinetic Theory",
                "Oscillations",
                "Waves"
            ],
            Chemistry: [
                "Some Basic Concepts of Chemistry",
                "Structure of Atom",
                "Classification of Elements and Periodicity in Properties",
                "Chemical Bonding and Molecular Structure",
                "States of Matter",
                "Thermodynamics",
                "Equilibrium",
                "Redox Reactions",
                "Hydrogen",
                "s-Block Elements",
                "p-Block Elements",
                "Organic Chemistry: Basic Principles",
                "Hydrocarbons",
                "Environmental Chemistry"
            ],
            Mathematics: [
                "Sets",
                "Relations and Functions",
                "Trigonometric Functions",
                "Principle of Mathematical Induction",
                "Complex Numbers and Quadratic Equations",
                "Linear Inequalities",
                "Permutations and Combinations",
                "Binomial Theorem",
                "Sequences and Series",
                "Straight Lines",
                "Conic Sections",
                "Introduction to Three Dimensional Geometry",
                "Limits and Derivatives",
                "Mathematical Reasoning",
                "Statistics",
                "Probability"
            ]
        },
        "Class 12": {
            Physics: [
                "Electric Charges and Fields",
                "Electrostatic Potential and Capacitance",
                "Current Electricity",
                "Moving Charges and Magnetism",
                "Magnetism and Matter",
                "Electromagnetic Induction",
                "Alternating Current",
                "Electromagnetic Waves",
                "Ray Optics and Optical Instruments",
                "Wave Optics",
                "Dual Nature of Radiation and Matter",
                "Atoms",
                "Nuclei",
                "Semiconductor Electronics",
                "Communication Systems"
            ],
            Chemistry: [
                "Solid State",
                "Solutions",
                "Electrochemistry",
                "Chemical Kinetics",
                "Surface Chemistry",
                "General Principles and Processes of Isolation of Elements",
                "p-Block Elements",
                "d and f Block Elements",
                "Coordination Compounds",
                "Haloalkanes and Haloarenes",
                "Alcohols, Phenols and Ethers",
                "Aldehydes, Ketones and Carboxylic Acids",
                "Amines",
                "Biomolecules",
                "Polymers",
                "Chemistry in Everyday Life"
            ],
            Mathematics: [
                "Relations and Functions",
                "Inverse Trigonometric Functions",
                "Matrices",
                "Determinants",
                "Continuity and Differentiability",
                "Application of Derivatives",
                "Integrals",
                "Application of Integrals",
                "Differential Equations",
                "Vector Algebra",
                "Three Dimensional Geometry",
                "Linear Programming",
                "Probability"
            ]
        }
    }
};

const App = () => {
    const [currentExam, setCurrentExam] = useState(localStorage.getItem('currentExam') || '');
    const [view, setView] = useState(currentExam ? 'home' : 'exam-select');
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [selectedChapter, setSelectedChapter] = useState('');
    const [progressData, setProgressData] = useState(() => {
        const saved = localStorage.getItem('progressData');
        return saved ? JSON.parse(saved) : {};
    });
    const [customChapters, setCustomChapters] = useState(() => {
        const saved = localStorage.getItem('customChapters');
        return saved ? JSON.parse(saved) : {};
    });
    const [isEditMode, setIsEditMode] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '' });
    const [showModal, setShowModal] = useState(false);
    const [modalConfig, setModalConfig] = useState({ title: '', message: '', onConfirm: null });

    useEffect(() => {
        if (currentExam) {
            localStorage.setItem('currentExam', currentExam);
        }
    }, [currentExam]);

    useEffect(() => {
        localStorage.setItem('progressData', JSON.stringify(progressData));
    }, [progressData]);

    useEffect(() => {
        localStorage.setItem('customChapters', JSON.stringify(customChapters));
    }, [customChapters]);

    useEffect(() => {
        if (toast.show) {
            const timer = setTimeout(() => setToast({ show: false, message: '' }), 3000);
            return () => clearTimeout(timer);
        }
    }, [toast.show]);

    const showToast = (message) => {
        setToast({ show: true, message });
    };

    const changeExam = () => {
        if (confirm('Are you sure you want to change exam? This will take you to the exam selection screen.')) {
            setCurrentExam('');
            setView('exam-select');
            setSelectedClass('');
            setSelectedSubject('');
            setSelectedChapter('');
        }
    };

    const selectExam = (exam) => {
        setCurrentExam(exam);
        setView('home');
        showToast(`Switched to ${exam} preparation mode`);
    };

    const selectClass = (className) => {
        setSelectedClass(className);
        setView('subjects');
    };

    const selectSubject = (subject) => {
        setSelectedSubject(subject);
        setView('chapters');
    };

    const getAllChapters = (className, subject) => {
        const baseChapters = EXAM_SYLLABUS[currentExam]?.[className]?.[subject] || [];
        const customKey = `${currentExam}-${className}-${subject}`;
        const customChaptersList = customChapters[customKey] || [];
        return [...baseChapters, ...customChaptersList];
    };

    const selectChapter = (chapter) => {
        setSelectedChapter(chapter);
        setView('detail');
    };

    const getChapterProgress = (className, subject, chapter) => {
        const key = `${currentExam}-${className}-${subject}-${chapter}`;
        const data = progressData[key] || {};
        
        const weights = {
            theory: 25,
            pyqs: 15,
            ncert: 15,
            revision1: 15,
            revision2: 15,
            tests: 15
        };
        
        let totalProgress = 0;
        Object.keys(weights).forEach(task => {
            if (data[task]) {
                totalProgress += weights[task];
            }
        });
        
        if (data.satisfaction) {
            totalProgress += data.satisfaction;
        }
        
        return Math.min(totalProgress, 100);
    };

    const getRatingCategory = (progress) => {
        if (progress >= 90) return 'strong';
        if (progress >= 70) return 'moderate';
        if (progress > 0) return 'weak';
        return 'not-rated';
    };

    const updateChapterData = (className, subject, chapter, updates) => {
        const key = `${currentExam}-${className}-${subject}-${chapter}`;
        setProgressData(prev => ({
            ...prev,
            [key]: { ...(prev[key] || {}), ...updates }
        }));
        showToast('Progress updated!');
    };

    const resetChapter = () => {
        if (confirm('Are you sure you want to reset this chapter? All progress will be lost.')) {
            const key = `${currentExam}-${selectedClass}-${selectedSubject}-${selectedChapter}`;
            setProgressData(prev => {
                const newData = { ...prev };
                delete newData[key];
                return newData;
            });
            showToast('Chapter reset successfully!');
        }
    };

    const addCustomChapter = (chapterName) => {
        const customKey = `${currentExam}-${selectedClass}-${selectedSubject}`;
        setCustomChapters(prev => ({
            ...prev,
            [customKey]: [...(prev[customKey] || []), chapterName]
        }));
        showToast('Chapter added successfully!');
    };

    const renameChapter = (oldName, newName) => {
        const customKey = `${currentExam}-${selectedClass}-${selectedSubject}`;
        const chapters = customChapters[customKey] || [];
        
        if (chapters.includes(oldName)) {
            setCustomChapters(prev => ({
                ...prev,
                [customKey]: prev[customKey].map(ch => ch === oldName ? newName : ch)
            }));
            
            // Also update progress data
            const oldKey = `${currentExam}-${selectedClass}-${selectedSubject}-${oldName}`;
            const newKey = `${currentExam}-${selectedClass}-${selectedSubject}-${newName}`;
            
            if (progressData[oldKey]) {
                setProgressData(prev => {
                    const newData = { ...prev };
                    newData[newKey] = newData[oldKey];
                    delete newData[oldKey];
                    return newData;
                });
            }
            
            showToast('Chapter renamed successfully!');
        }
    };

    const deleteChapter = (chapterName) => {
        const customKey = `${currentExam}-${selectedClass}-${selectedSubject}`;
        const chapters = customChapters[customKey] || [];
        
        if (chapters.includes(chapterName)) {
            // Show confirmation modal
            setModalConfig({
                title: 'Delete Chapter?',
                message: `Are you sure you want to delete "${chapterName}"? All progress data for this chapter will be lost. This action cannot be undone.`,
                onConfirm: () => {
                    setCustomChapters(prev => ({
                        ...prev,
                        [customKey]: prev[customKey].filter(ch => ch !== chapterName)
                    }));
                    
                    // Also delete progress data
                    const progressKey = `${currentExam}-${selectedClass}-${selectedSubject}-${chapterName}`;
                    setProgressData(prev => {
                        const newData = { ...prev };
                        delete newData[progressKey];
                        return newData;
                    });
                    
                    showToast('Chapter deleted successfully!');
                    setShowModal(false);
                }
            });
            setShowModal(true);
        }
    };

    const exportData = () => {
        const dataToExport = {
            exam: currentExam,
            progressData,
            customChapters,
            exportDate: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${currentExam}-progress-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Data exported successfully!');
    };

    const importData = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                if (data.progressData) setProgressData(data.progressData);
                if (data.customChapters) setCustomChapters(data.customChapters);
                if (data.exam) {
                    setCurrentExam(data.exam);
                    setView('home');
                }
                showToast('Data imported successfully!');
            } catch (error) {
                alert('Error importing data. Please check the file format.');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    };

    const getAnalytics = () => {
        let totalChapters = 0;
        let completedChapters = 0;
        let strongCount = 0;
        let moderateCount = 0;
        let weakCount = 0;
        let totalSatisfaction = 0;
        let satisfactionCount = 0;
        const subjectProgress = {};

        Object.keys(EXAM_SYLLABUS[currentExam] || {}).forEach(className => {
            Object.keys(EXAM_SYLLABUS[currentExam][className]).forEach(subject => {
                const chapters = getAllChapters(className, subject);
                totalChapters += chapters.length;
                
                if (!subjectProgress[subject]) {
                    subjectProgress[subject] = { total: 0, completed: 0 };
                }
                
                chapters.forEach(chapter => {
                    const progress = getChapterProgress(className, subject, chapter);
                    const key = `${currentExam}-${className}-${subject}-${chapter}`;
                    const data = progressData[key] || {};
                    
                    subjectProgress[subject].total += 1;
                    subjectProgress[subject].completed += progress;
                    
                    if (progress === 100) completedChapters++;
                    const rating = getRatingCategory(progress);
                    if (rating === 'strong') strongCount++;
                    else if (rating === 'moderate') moderateCount++;
                    else if (rating === 'weak') weakCount++;
                    
                    if (data.satisfaction) {
                        totalSatisfaction += data.satisfaction;
                        satisfactionCount++;
                    }
                });
            });
        });

        const overallProgress = totalChapters > 0 ? Math.round(
            (Object.values(subjectProgress).reduce((sum, s) => sum + s.completed, 0) / totalChapters)
        ) : 0;

        let neglectedSubject = 'None';
        let neglectedProgress = 100;
        Object.entries(subjectProgress).forEach(([subject, data]) => {
            const subjectAvg = data.total > 0 ? Math.round(data.completed / data.total) : 0;
            if (subjectAvg < neglectedProgress) {
                neglectedProgress = subjectAvg;
                neglectedSubject = subject;
            }
        });

        return {
            totalChapters,
            completedChapters,
            overallProgress,
            strongCount,
            moderateCount,
            weakCount,
            avgSatisfaction: satisfactionCount > 0 ? (totalSatisfaction / satisfactionCount).toFixed(1) : '0.0',
            neglectedSubject,
            neglectedProgress
        };
    };

    const ExamSelectView = () => {
        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'header' },
                React.createElement('h1', { className: 'logo' }, 'Syllabus Tracker'),
                React.createElement('p', { className: 'tagline' }, 'Master Your Exam Preparation')
            ),
            React.createElement('div', { className: 'grid grid-2', style: { maxWidth: '900px', margin: '0 auto' } },
                React.createElement('div', {
                    className: 'card exam-card',
                    onClick: () => selectExam('NEET')
                },
                    React.createElement('div', { className: 'exam-icon' }, '🏥'),
                    React.createElement('h2', { className: 'card-title' }, 'NEET'),
                    React.createElement('p', { className: 'card-subtitle' }, 'National Eligibility cum Entrance Test'),
                    React.createElement('div', { className: 'exam-subjects' },
                        React.createElement('span', { className: 'exam-subject-tag' }, 'Physics'),
                        React.createElement('span', { className: 'exam-subject-tag' }, 'Chemistry'),
                        React.createElement('span', { className: 'exam-subject-tag' }, 'Biology')
                    )
                ),
                React.createElement('div', {
                    className: 'card exam-card',
                    onClick: () => selectExam('JEE')
                },
                    React.createElement('div', { className: 'exam-icon' }, '⚙️'),
                    React.createElement('h2', { className: 'card-title' }, 'JEE'),
                    React.createElement('p', { className: 'card-subtitle' }, 'Joint Entrance Examination'),
                    React.createElement('div', { className: 'exam-subjects' },
                        React.createElement('span', { className: 'exam-subject-tag' }, 'Physics'),
                        React.createElement('span', { className: 'exam-subject-tag' }, 'Chemistry'),
                        React.createElement('span', { className: 'exam-subject-tag' }, 'Mathematics')
                    )
                )
            ),
            React.createElement('div', { 
                className: 'social-links',
                style: { 
                    marginTop: '3rem',
                    display: 'flex',
                    gap: '1.5rem',
                    justifyContent: 'center',
                    flexWrap: 'wrap'
                }
            },
                React.createElement('a', {
                    href: 'https://www.instagram.com/naitik156',
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'social-link',
                    style: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.75rem 1.5rem',
                        background: 'linear-gradient(135deg, #E1306C, #C13584, #833AB4)',
                        color: 'white',
                        borderRadius: '50px',
                        textDecoration: 'none',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 15px rgba(225, 48, 108, 0.3)'
                    }
                },
                    React.createElement('span', { style: { fontSize: '1.5rem' } }, '📸'),
                    React.createElement('span', null, '@naitik156')
                ),
                React.createElement('a', {
                    href: 'https://github.com/naitik156',
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'social-link',
                    style: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.75rem 1.5rem',
                        background: 'linear-gradient(135deg, #333, #24292e)',
                        color: 'white',
                        borderRadius: '50px',
                        textDecoration: 'none',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 15px rgba(36, 41, 46, 0.3)'
                    }
                },
                    React.createElement('span', { style: { fontSize: '1.5rem' } }, '💻'),
                    React.createElement('span', null, 'naitik156')
                )
            )
        );
    };

    const HomePage = () => {
        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'nav-breadcrumb' },
                React.createElement('span', { className: 'breadcrumb-item', onClick: changeExam }, 'Exam Select'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item active' }, 'Home')
            ),
            React.createElement('div', { className: 'header' },
                React.createElement('h2', { className: 'logo' }, `${currentExam} Syllabus Tracker`),
                React.createElement('p', { className: 'tagline' }, 'Choose your class to begin'),
                React.createElement('button', {
                    className: 'btn btn-secondary',
                    onClick: () => setView('dashboard'),
                    style: { marginTop: '1rem' }
                }, '📊 View Dashboard')
            ),
            React.createElement('div', { className: 'grid grid-2' },
                Object.keys(EXAM_SYLLABUS[currentExam] || {}).map(className =>
                    React.createElement('div', {
                        key: className,
                        className: 'card class-card',
                        onClick: () => selectClass(className)
                    },
                        React.createElement('div', { className: 'class-icon' }, className === 'Class 11' ? '📚' : '🎓'),
                        React.createElement('h3', { className: 'card-title' }, className),
                        React.createElement('p', { className: 'card-subtitle' }, 
                            Object.keys(EXAM_SYLLABUS[currentExam][className]).length + ' Subjects'
                        )
                    )
                )
            )
        );
    };

    const SubjectsView = () => {
        const subjects = Object.keys(EXAM_SYLLABUS[currentExam][selectedClass] || {});
        
        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'nav-breadcrumb' },
                React.createElement('span', { className: 'breadcrumb-item', onClick: changeExam }, 'Exam Select'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('home') }, 'Home'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item active' }, selectedClass)
            ),
            React.createElement('div', { className: 'header' },
                React.createElement('h2', { className: 'logo' }, selectedClass)
            ),
            React.createElement('div', { className: 'grid grid-3' },
                subjects.map(subject => {
                    const chapters = getAllChapters(selectedClass, subject);
                    let totalProgress = 0;
                    chapters.forEach(chapter => {
                        totalProgress += getChapterProgress(selectedClass, subject, chapter);
                    });
                    const avgProgress = chapters.length > 0 ? Math.round(totalProgress / chapters.length) : 0;

                    return React.createElement('div', {
                        key: subject,
                        className: `card subject-card subject-${subject.toLowerCase().replace(/\s+/g, '-')}`,
                        onClick: () => selectSubject(subject)
                    },
                        React.createElement('h3', { className: 'card-title' }, subject),
                        React.createElement('p', { className: 'card-subtitle' }, `${chapters.length} Chapters`),
                        React.createElement('div', { className: 'progress-container' },
                            React.createElement('div', { className: 'progress-label' },
                                React.createElement('span', null, 'Progress'),
                                React.createElement('span', null, `${avgProgress}%`)
                            ),
                            React.createElement('div', { className: 'progress-bar-bg' },
                                React.createElement('div', { 
                                    className: 'progress-bar-fill', 
                                    style: { width: `${avgProgress}%` } 
                                })
                            )
                        )
                    );
                })
            )
        );
    };

    const ChaptersView = () => {
        const [newChapterName, setNewChapterName] = useState('');
        const [editingChapter, setEditingChapter] = useState(null);
        const [editingName, setEditingName] = useState('');
        
        const chapters = getAllChapters(selectedClass, selectedSubject);
        const baseChapters = EXAM_SYLLABUS[currentExam]?.[selectedClass]?.[selectedSubject] || [];

        const handleAddChapter = () => {
            if (newChapterName.trim()) {
                addCustomChapter(newChapterName.trim());
                setNewChapterName('');
            }
        };

        const handleRenameChapter = (oldName) => {
            if (editingName.trim() && editingName !== oldName) {
                renameChapter(oldName, editingName.trim());
            }
            setEditingChapter(null);
            setEditingName('');
        };

        const handleChapterClick = (chapter) => {
            if (!isEditMode) {
                selectChapter(chapter);
            }
        };

        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'nav-breadcrumb' },
                React.createElement('span', { className: 'breadcrumb-item', onClick: changeExam }, 'Exam Select'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('home') }, 'Home'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('subjects') }, selectedClass),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item active' }, selectedSubject)
            ),
            React.createElement('div', { 
                className: 'header',
                style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }
            },
                React.createElement('h2', { className: 'logo' }, selectedSubject),
                React.createElement('button', {
                    className: `btn ${isEditMode ? 'btn-success' : 'btn-secondary'} edit-toggle-btn`,
                    onClick: () => {
                        setIsEditMode(!isEditMode);
                        setEditingChapter(null);
                        showToast(isEditMode ? 'Edit mode disabled' : 'Edit mode enabled');
                    }
                },
                    isEditMode ? '✓ Done Editing' : '✏️ Edit Chapters'
                )
            ),
            isEditMode && React.createElement('div', { 
                className: 'edit-mode-banner',
                style: {
                    background: 'rgba(15, 118, 110, 0.1)',
                    border: '2px dashed var(--primary)',
                    padding: '1rem',
                    borderRadius: '12px',
                    marginBottom: '1.5rem',
                    textAlign: 'center',
                    color: 'var(--primary)',
                    fontWeight: '600'
                }
            },
                React.createElement('span', { style: { fontSize: '1.5rem', marginRight: '0.5rem' } }, '✏️'),
                'Edit Mode Active: Click chapter names to rename, use - to delete, or + to add new chapters'
            ),
            React.createElement('div', { className: 'grid grid-2' },
                chapters.map(chapter => {
                    const progress = getChapterProgress(selectedClass, selectedSubject, chapter);
                    const rating = getRatingCategory(progress);
                    const isCustom = !baseChapters.includes(chapter);
                    const isEditing = editingChapter === chapter;

                    return React.createElement('div', {
                        key: chapter,
                        className: `card chapter-card chapter-${rating}`,
                        onClick: () => handleChapterClick(chapter),
                        style: { cursor: isEditMode ? 'default' : 'pointer' }
                    },
                        React.createElement('div', { 
                            className: 'chapter-header',
                            style: { 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center',
                                marginBottom: '0.5rem'
                            }
                        },
                            isEditing ? 
                                React.createElement('input', {
                                    type: 'text',
                                    value: editingName,
                                    onChange: (e) => setEditingName(e.target.value),
                                    onKeyPress: (e) => {
                                        if (e.key === 'Enter') {
                                            handleRenameChapter(chapter);
                                        }
                                    },
                                    onBlur: () => handleRenameChapter(chapter),
                                    autoFocus: true,
                                    className: 'chapter-edit-input',
                                    style: {
                                        flex: 1,
                                        padding: '0.5rem',
                                        border: '2px solid var(--primary)',
                                        borderRadius: '8px',
                                        fontSize: '1rem',
                                        fontWeight: '600'
                                    },
                                    onClick: (e) => e.stopPropagation()
                                })
                            :
                                React.createElement('h3', { 
                                    className: 'chapter-title',
                                    onClick: (e) => {
                                        if (isEditMode && isCustom) {
                                            e.stopPropagation();
                                            setEditingChapter(chapter);
                                            setEditingName(chapter);
                                        }
                                    },
                                    style: { 
                                        cursor: isEditMode && isCustom ? 'text' : 'inherit',
                                        flex: 1
                                    }
                                }, chapter),
                            isEditMode && isCustom && !isEditing && React.createElement('button', {
                                className: 'delete-chapter-btn',
                                onClick: (e) => {
                                    e.stopPropagation();
                                    deleteChapter(chapter);
                                },
                                style: {
                                    background: 'var(--danger)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '36px',
                                    height: '36px',
                                    minWidth: '36px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    fontSize: '1.5rem',
                                    fontWeight: 'bold',
                                    transition: 'all 0.2s ease',
                                    flexShrink: 0
                                },
                                title: 'Delete Chapter'
                            }, '−')
                        ),
                        React.createElement('div', { className: 'progress-container' },
                            React.createElement('div', { className: 'progress-label' },
                                React.createElement('span', null, `Progress: ${progress}%`),
                                React.createElement('span', { 
                                    className: `rating-badge rating-${rating}`,
                                    style: {
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '12px',
                                        fontSize: '0.75rem',
                                        fontWeight: '600',
                                        textTransform: 'capitalize'
                                    }
                                }, rating === 'not-rated' ? 'Not Started' : rating)
                            ),
                            React.createElement('div', { className: 'progress-bar-bg' },
                                React.createElement('div', { 
                                    className: 'progress-bar-fill', 
                                    style: { width: `${progress}%` } 
                                })
                            )
                        )
                    );
                }),
                isEditMode && React.createElement('div', {
                    className: 'card add-chapter-card',
                    style: {
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '200px',
                        border: '2px dashed var(--primary)',
                        background: 'rgba(15, 118, 110, 0.03)',
                        cursor: 'default'
                    }
                },
                    React.createElement('div', { 
                        className: 'add-chapter-icon',
                        style: { 
                            fontSize: '3rem', 
                            color: 'var(--primary)',
                            marginBottom: '1rem'
                        } 
                    }, '+'),
                    React.createElement('h3', { 
                        className: 'card-title',
                        style: { marginBottom: '1rem', color: 'var(--primary)' }
                    }, 'Add New Chapter'),
                    React.createElement('div', { 
                        className: 'add-chapter-form',
                        style: { 
                            width: '100%', 
                            padding: '0 1rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem'
                        }
                    },
                        React.createElement('input', {
                            type: 'text',
                            placeholder: 'Enter chapter name...',
                            value: newChapterName,
                            onChange: (e) => setNewChapterName(e.target.value),
                            onKeyPress: (e) => {
                                if (e.key === 'Enter') {
                                    handleAddChapter();
                                }
                            },
                            style: {
                                padding: '0.75rem',
                                border: '2px solid var(--border)',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                width: '100%'
                            }
                        }),
                        React.createElement('button', {
                            className: 'btn btn-primary',
                            onClick: handleAddChapter,
                            disabled: !newChapterName.trim(),
                            style: { width: '100%' }
                        }, '+ Add Chapter')
                    )
                )
            )
        );
    };

    const DetailView = () => {
        const chapterKey = `${currentExam}-${selectedClass}-${selectedSubject}-${selectedChapter}`;
        const chapterData = progressData[chapterKey] || {};
        const progress = getChapterProgress(selectedClass, selectedSubject, selectedChapter);
        const rating = getRatingCategory(progress);

        const tasks = [
            { key: 'theory', label: 'Theory Read (25%)', weight: 25 },
            { key: 'pyqs', label: 'PYQs Solved (15%)', weight: 15 },
            { key: 'ncert', label: 'NCERT Questions (15%)', weight: 15 },
            { key: 'revision1', label: 'First Revision (15%)', weight: 15 },
            { key: 'revision2', label: 'Second Revision (15%)', weight: 15 },
            { key: 'tests', label: 'Tests Attempted (15%)', weight: 15 }
        ];

        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'nav-breadcrumb' },
                React.createElement('span', { className: 'breadcrumb-item', onClick: changeExam }, 'Exam Select'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('home') }, 'Home'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('subjects') }, selectedClass),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('chapters') }, selectedSubject),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item active' }, selectedChapter)
            ),
            React.createElement('div', { className: 'detail-card' },
                React.createElement('h2', { className: 'detail-title' }, selectedChapter),
                React.createElement('div', { className: 'progress-stats' },
                    React.createElement('div', { className: 'stat' },
                        React.createElement('div', { className: 'stat-value' }, `${progress}%`),
                        React.createElement('div', { className: 'stat-label' }, 'Progress')
                    ),
                    React.createElement('div', { className: 'stat' },
                        React.createElement('div', { 
                            className: `stat-value rating-${rating}`,
                            style: { textTransform: 'capitalize' }
                        }, rating === 'not-rated' ? 'Not Started' : rating),
                        React.createElement('div', { className: 'stat-label' }, 'Rating')
                    )
                ),
                React.createElement('div', { className: 'progress-container', style: { marginBottom: '2rem' } },
                    React.createElement('div', { className: 'progress-bar-bg', style: { height: '12px' } },
                        React.createElement('div', { 
                            className: 'progress-bar-fill', 
                            style: { width: `${progress}%`, height: '12px' } 
                        })
                    )
                ),
                React.createElement('div', { 
                    className: 'weight-info', 
                    style: { 
                        background: 'rgba(15, 118, 110, 0.05)', 
                        padding: '1rem', 
                        borderRadius: '8px', 
                        marginBottom: '1.5rem',
                        fontSize: '0.85rem',
                        color: 'var(--text-light)'
                    } 
                },
                    React.createElement('strong', null, 'Progress Calculation: '),
                    'Each task has a weight that contributes to your overall progress (Total = 100%)'
                ),
                React.createElement('table', { className: 'task-table' },
                    React.createElement('tbody', null,
                        tasks.map(task => React.createElement('tr', { key: task.key },
                            React.createElement('td', { className: 'task-label' }, task.label),
                            React.createElement('td', { className: 'checkbox-wrapper' },
                                React.createElement('input', {
                                    type: 'checkbox',
                                    className: 'custom-checkbox',
                                    checked: !!chapterData[task.key],
                                    onChange: (e) => {
                                        updateChapterData(selectedClass, selectedSubject, selectedChapter, { [task.key]: e.target.checked });
                                    }
                                })
                            )
                        )),
                        React.createElement('tr', null,
                            React.createElement('td', { className: 'task-label' }, 'Satisfaction Level (1% per star, max 10%)'),
                            React.createElement('td', null,
                                React.createElement('div', { className: 'star-rating' },
                                    [...Array(10)].map((_, i) => React.createElement('span', {
                                        key: i,
                                        className: `star ${(chapterData.satisfaction || 0) > i ? 'filled' : ''}`,
                                        onClick: () => {
                                            updateChapterData(selectedClass, selectedSubject, selectedChapter, { satisfaction: i + 1 });
                                        }
                                    }, '★'))
                                )
                            )
                        )
                    )
                ),
                React.createElement('div', { className: 'action-buttons' },
                    React.createElement('button', { className: 'btn btn-danger', onClick: resetChapter }, 'Reset Chapter')
                )
            )
        );
    };

    const DashboardView = () => {
        const analytics = getAnalytics();

        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'nav-breadcrumb' },
                React.createElement('span', { className: 'breadcrumb-item', onClick: changeExam }, 'Exam Select'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('home') }, 'Home'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item active' }, 'Dashboard')
            ),
            React.createElement('div', { className: 'header', style: { marginBottom: '2rem' } },
                React.createElement('h2', { className: 'logo', style: { fontSize: '2rem' } }, `${currentExam} Performance Analytics`),
                React.createElement('div', { style: { marginTop: '1.5rem', display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' } },
                    React.createElement('button', {
                        className: 'btn btn-primary',
                        onClick: exportData,
                        style: { minWidth: '150px' }
                    }, '📥 Export Data'),
                    React.createElement('label', {
                        className: 'btn btn-primary',
                        style: { cursor: 'pointer', minWidth: '150px' }
                    },
                        '📤 Import Data',
                        React.createElement('input', {
                            type: 'file',
                            accept: '.json',
                            onChange: importData,
                            style: { display: 'none' }
                        })
                    )
                )
            ),
            React.createElement('div', { className: 'dashboard-stats' },
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value' }, `${analytics.overallProgress}%`),
                    React.createElement('div', { className: 'stat-label' }, 'Overall Completion')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value' }, `${analytics.completedChapters}/${analytics.totalChapters}`),
                    React.createElement('div', { className: 'stat-label' }, 'Chapters Completed')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value', style: { color: 'var(--success)' } }, analytics.strongCount),
                    React.createElement('div', { className: 'stat-label' }, 'Strong Chapters')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value', style: { color: 'var(--warning)' } }, analytics.moderateCount),
                    React.createElement('div', { className: 'stat-label' }, 'Moderate Chapters')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value', style: { color: 'var(--danger)' } }, analytics.weakCount),
                    React.createElement('div', { className: 'stat-label' }, 'Weak Chapters')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value' }, `${analytics.avgSatisfaction}/10`),
                    React.createElement('div', { className: 'stat-label' }, 'Avg Satisfaction')
                )
            ),
            React.createElement('div', { className: 'card', style: { marginTop: '2rem' } },
                React.createElement('h3', { className: 'card-title' }, 'Most Neglected Subject'),
                React.createElement('p', { className: 'card-subtitle' }, analytics.neglectedSubject),
                React.createElement('div', { className: 'progress-container' },
                    React.createElement('div', { className: 'progress-label' },
                        React.createElement('span', null, 'Progress'),
                        React.createElement('span', null, `${analytics.neglectedProgress}%`)
                    ),
                    React.createElement('div', { className: 'progress-bar-bg' },
                        React.createElement('div', { className: 'progress-bar-fill', style: { width: `${analytics.neglectedProgress}%` } })
                    )
                )
            )
        );
    };

    return React.createElement(React.Fragment, null,
        view === 'exam-select' && React.createElement(ExamSelectView),
        view === 'home' && React.createElement(HomePage),
        view === 'subjects' && React.createElement(SubjectsView),
        view === 'chapters' && React.createElement(ChaptersView),
        view === 'detail' && React.createElement(DetailView),
        view === 'dashboard' && React.createElement(DashboardView),
        showModal && React.createElement('div', { className: 'modal', onClick: () => setShowModal(false) },
            React.createElement('div', { className: 'modal-content', onClick: (e) => e.stopPropagation() },
                React.createElement('h3', { className: 'modal-title' }, modalConfig.title),
                React.createElement('p', { style: { marginBottom: '1.5rem' } }, modalConfig.message),
                React.createElement('div', { className: 'modal-buttons' },
                    React.createElement('button', { 
                        className: 'btn btn-secondary', 
                        onClick: () => setShowModal(false),
                        style: { flex: 1 }
                    }, '✕ No, Cancel'),
                    React.createElement('button', { 
                        className: 'btn btn-danger', 
                        onClick: () => {
                            if (modalConfig.onConfirm) {
                                modalConfig.onConfirm();
                            }
                        },
                        style: { flex: 1 }
                    }, '✓ Yes, Delete')
                )
            )
        ),
        toast.show && React.createElement('div', { className: 'toast' }, toast.message)
    );
};

ReactDOM.render(React.createElement(App), document.getElementById('root'));
