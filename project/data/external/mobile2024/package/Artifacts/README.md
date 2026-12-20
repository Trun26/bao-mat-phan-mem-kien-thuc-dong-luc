# A Developer-Centric Study Exploring Mobile Application Security Practices and Challenges

The preprint of the paper is available at [https://arxiv.org/pdf/2408.09032](https://arxiv.org/pdf/2408.09032)

## Artifacts
The table below describes the artifacts associated with this study.
|               **File**              |                                                                  **Purpose**                                                                  |
|:-----------------------------------:|:---------------------------------------------------------------------------------------------------------------------------------------------:|
| SurveyResponse.csv                  | The results of the online survey. This file contains only responses from participants who completed all required survey questions.            |
| SurveyQuestions.docx                | This file contains the survey questions in the form they were presented to participants.                                                      |
| ParticipantLocation.xlsx            | This file shows the location (based on Qualtircs metadata) of participants who responded to the survey.                                       |
| IRB_Approval.pdf                    | This is the IRB approval document.                                                                                                            |
| freetext-responses-categorized.xlsx | This file is related to survey questions #20, #22, and #23. It is a manual categorization of free-text responses by the authors.              |
| likert-figures\*.pdf                | The files in this directory are the Likert figures used in the paper.                                                                         |
| multichoice-questions\*.csv         | The files in this directory show the frequency of occurrence for the answer options associated with single-choice and multi-choice questions. |
| code\                               | Python code to generate the Likert charts and the csv files showing the frequency of occurrence for the answer options                        |
| LICENSE.txt                         | Open-source license compliant with OSI                                                                                                        |

## Code
The code is written in Python.

### Code Files
1. *requirements.txt* - Required packages
2. *MultiChoiceAnalysis.py* - This file contains the logic to analyze the multichoice questions to generate the frequency of occurrence of the answer options. The csv files are created in the parent directory
3. *main-mobileSecurity.py* - This file reads SurveyResponse.csv (in the parent directory) and has the code to generate the likert charts and calls *MultiChoiceAnalysis.py*. The Likert charts are created in the parent directory.

### Code Execution

 1. Create a Python virtual environment:
    python -m venv venv

2. Activate the virtual environment:
    venv\Scripts\activate

3. Install packages
    pip install -r requirements.txt

4. Run the Python code:
    python main-mobileSecurity.py

### Output
The CSV and PDF files will be created in the parent directory. 
The Likert charts (i.e., PDF files) are created in a directory called "likert-figures" 
The CSV files are created in a directory called "multichoice-questions" 
*Note: We include these output files in the artifacts package by default. The user can delete these directories and run the code to regnerate the files.* 