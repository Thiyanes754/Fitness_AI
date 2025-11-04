import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportPlanToPDF = async (planData, userData) => {
  try {
    // Validate inputs
    if (!planData || !userData) {
      throw new Error('Plan data or user data is missing');
    }
    
    if (!planData.workoutPlan || !planData.dietPlan) {
      throw new Error('Incomplete plan data. Please regenerate your plan.');
    }

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPos = 20;

    // Title
    doc.setFontSize(20);
    doc.text('Personalized Fitness Plan', pageWidth / 2, yPos, { align: 'center' });
    yPos += 10;

    // User Info
    doc.setFontSize(12);
    doc.text(`Name: ${userData.name}`, 20, yPos);
    yPos += 7;
    doc.text(`Age: ${userData.age} | Gender: ${userData.gender}`, 20, yPos);
    yPos += 7;
    doc.text(`Height: ${userData.height} cm | Weight: ${userData.weight} kg`, 20, yPos);
    yPos += 7;
    
    // Fitness Goals (handle both old and new format)
    const fitnessGoals = Array.isArray(userData.fitnessGoals) 
      ? userData.fitnessGoals.join(', ') 
      : (userData.fitnessGoal || 'General Fitness');
    const goalsText = `Goals: ${fitnessGoals}`;
    const goalsLines = doc.splitTextToSize(goalsText, pageWidth - 40);
    doc.text(goalsLines, 20, yPos);
    yPos += goalsLines.length * 5 + 2;
    
    doc.text(`Level: ${userData.fitnessLevel}`, 20, yPos);
    yPos += 7;
    
    if (userData.includeCardio) {
      doc.text('Includes Cardio Training', 20, yPos);
      yPos += 7;
    }
    
    if (userData.stressLevel) {
      doc.text(`Stress Level: ${userData.stressLevel.charAt(0).toUpperCase() + userData.stressLevel.slice(1)}`, 20, yPos);
      yPos += 7;
    }
    
    yPos += 10;

    // Workout Plan
    doc.setFontSize(16);
    doc.text('Workout Plan', 20, yPos);
    yPos += 10;

    doc.setFontSize(11);
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    days.forEach(day => {
      if (yPos > pageHeight - 30) {
        doc.addPage();
        yPos = 20;
      }

      const dayData = planData.workoutPlan[day];
      doc.setFont('helvetica', 'bold');
      doc.text(day.charAt(0).toUpperCase() + day.slice(1) + ':', 25, yPos);
      yPos += 6;

      doc.setFont('helvetica', 'normal');
      if (typeof dayData === 'string') {
        doc.text(dayData, 30, yPos);
        yPos += 7;
      } else if (dayData && dayData.exercises) {
        dayData.exercises.forEach(ex => {
          const text = `${ex.name} - ${ex.sets} sets × ${ex.reps} (Rest: ${ex.rest})`;
          const lines = doc.splitTextToSize(text, pageWidth - 50);
          doc.text(lines, 30, yPos);
          yPos += lines.length * 5 + 2;
        });
        yPos += 3;
      }
    });

    // New page for Diet Plan
    doc.addPage();
    yPos = 20;

    doc.setFontSize(16);
    doc.text('Diet Plan', 20, yPos);
    yPos += 10;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Breakfast:', 25, yPos);
    yPos += 6;
    doc.setFont('helvetica', 'normal');
    doc.text(planData.dietPlan.breakfast.meal, 30, yPos);
    yPos += 6;
    doc.text(`Calories: ${planData.dietPlan.breakfast.calories}`, 30, yPos);
    yPos += 10;

    doc.setFont('helvetica', 'bold');
    doc.text('Lunch:', 25, yPos);
    yPos += 6;
    doc.setFont('helvetica', 'normal');
    doc.text(planData.dietPlan.lunch.meal, 30, yPos);
    yPos += 6;
    doc.text(`Calories: ${planData.dietPlan.lunch.calories}`, 30, yPos);
    yPos += 10;

    doc.setFont('helvetica', 'bold');
    doc.text('Dinner:', 25, yPos);
    yPos += 6;
    doc.setFont('helvetica', 'normal');
    doc.text(planData.dietPlan.dinner.meal, 30, yPos);
    yPos += 6;
    doc.text(`Calories: ${planData.dietPlan.dinner.calories}`, 30, yPos);
    yPos += 10;

    if (planData.dietPlan.snacks && planData.dietPlan.snacks.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.text('Snacks:', 25, yPos);
      yPos += 6;
      doc.setFont('helvetica', 'normal');
      planData.dietPlan.snacks.forEach(snack => {
        doc.text(`${snack.item} - ${snack.calories} calories`, 30, yPos);
        yPos += 6;
      });
    }

    // Tips
    if (planData.tips && planData.tips.length > 0) {
      yPos += 10;
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Tips & Advice', 20, yPos);
      yPos += 10;
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      planData.tips.forEach(tip => {
        const lines = doc.splitTextToSize(`• ${tip}`, pageWidth - 50);
        doc.text(lines, 25, yPos);
        yPos += lines.length * 5 + 3;
      });
    }

    // Save PDF
    doc.save(`fitness-plan-${userData.name}-${Date.now()}.pdf`);
  } catch (error) {
    console.error('PDF export error:', error);
    throw error;
  }
};

