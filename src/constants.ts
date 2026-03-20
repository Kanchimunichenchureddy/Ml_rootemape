import { RoadmapData } from './types';

export const roadmapData: RoadmapData = {
  topics: [
    {
      id: 'intro',
      title: '1. Introduction',
      description: 'Understanding the role and responsibilities of an ML Engineer.',
      subTopics: [
        {
          id: 'what-is-ml-engineer',
          title: 'What is an ML Engineer?',
          description: 'A professional who builds and deploys machine learning models.',
          content: `### What is an ML Engineer?
An Machine Learning (ML) Engineer is a specialized software engineer who focuses on designing, building, and deploying AI models.

**Step-by-Step Role:**
1. **Data Preparation:** You take raw data (like millions of images or rows of text) and clean it so a computer can understand it.
2. **Model Training:** You choose an algorithm (like a recipe) and let it "learn" patterns from the data.
3. **Evaluation:** You test the model to see if it's accurate.
4. **Deployment:** You put the model into a real app (like a website or a phone) so people can use it.

**Real-World Example:**
Imagine **Netflix**. An ML Engineer builds the "Recommended for You" section. They take your watch history (Data), train a model to find patterns in what you like (Training), and then make sure that model works fast every time you open the app (Deployment).`,
          quiz: {
            question: "What is the primary responsibility of an ML Engineer?",
            options: [
              "Designing UI/UX for mobile apps",
              "Building and deploying machine learning models",
              "Managing company finances",
              "Writing marketing copy"
            ],
            correctAnswer: 1,
            explanation: "An ML Engineer's core role is to bridge the gap between data science and software engineering by building and deploying models."
          },
          tasks: [
            { id: 't1', title: 'Define ML Engineering', description: 'Write a 2-sentence definition of ML Engineering in your own words.', completed: false },
            { id: 't2', title: 'Explore Netflix Tech', description: 'Research how Netflix uses ML for recommendations.', completed: false }
          ],
          project: {
            title: "Simulating a Recommendation Pipeline",
            description: "A simple Python script that simulates how an ML Engineer might structure a recommendation system pipeline.",
            code: `def get_user_data(user_id):
    # Step 1: Data Collection
    return {"id": user_id, "history": ["Action", "Sci-Fi"]}

def train_recommender(data):
    # Step 2: Model Training (Simplified)
    if "Sci-Fi" in data["history"]:
        return "Interstellar"
    return "The Notebook"

def deploy_recommendation(movie):
    # Step 3: Deployment
    print(f"Recommended for you: {movie}")

# Running the pipeline
user = get_user_data(101)
recommendation = train_recommender(user)
deploy_recommendation(recommendation)`,
            explanation: [
              "We start by defining a function to collect user data (watch history).",
              "Next, we create a simple 'training' function that looks for patterns (if they like Sci-Fi).",
              "We then define a deployment function that would show the result to the user.",
              "Finally, we execute the full pipeline by calling each function in order."
            ]
          },
          completed: false
        },
        {
          id: 'ml-vs-ai',
          title: 'ML Engineer vs AI Engineer',
          description: 'Distinguishing between general AI and specialized ML roles.',
          content: `### ML vs AI: The Difference
Think of AI as the "Goal" and ML as the "Tool" to get there.

**1. Artificial Intelligence (AI):**
The broad concept of machines being able to carry out tasks in a way that we would consider "smart."
*   *Example:* A robot that can navigate a room or a chatbot that can talk like a human.

**2. Machine Learning (ML):**
A specific way of achieving AI. Instead of writing thousands of "if-then" rules, we give the computer data and let it figure out the rules itself.
*   *Example:* Teaching a computer to recognize a "Cat" by showing it 10,000 cat photos.

**Real-World Example:**
**Self-Driving Cars.** The *AI* is the overall system that drives the car. The *ML* is the specific part that recognizes stop signs or pedestrians by learning from millions of hours of driving video.`,
          quiz: {
            question: "Which of the following best describes the relationship between AI and ML?",
            options: [
              "AI is a subset of ML",
              "ML is a subset of AI",
              "They are completely unrelated",
              "ML is the goal, AI is the tool"
            ],
            correctAnswer: 1,
            explanation: "Machine Learning is a specific technique or subset used to achieve Artificial Intelligence."
          },
          tasks: [
            { id: 't3', title: 'Identify AI vs ML', description: 'Find 3 examples of AI in your daily life and identify the ML component.', completed: false }
          ],
          project: {
            title: "AI vs ML Classifier",
            description: "A simple logic-based script to classify if a scenario is AI or ML.",
            code: `def classify_scenario(scenario):
    if "learns from data" in scenario.lower():
        return "Machine Learning (ML)"
    return "Artificial Intelligence (AI)"

print(classify_scenario("A system that learns from data to predict sales"))
print(classify_scenario("A robot that follows pre-programmed rules"))`,
            explanation: [
              "We define a function that checks for the keyword 'learns from data'.",
              "If it finds the keyword, it classifies it as ML.",
              "Otherwise, it defaults to the broader category of AI.",
              "This demonstrates the core distinction: ML is data-driven learning."
            ]
          },
          completed: false
        },
        {
          id: 'skills-responsibilities',
          title: 'Skills and Responsibilities',
          description: 'Core competencies for the role.',
          content: `### Skills: The ML Engineer's Toolkit
Being an ML Engineer is a mix of Software Engineering and Data Science. You need to be good at both.

**Step-by-Step Skills:**
1. **Programming (Python):** The language of ML. You must write clean, efficient code.
2. **Mathematics:** Understanding Linear Algebra, Calculus, and Statistics to know how models work.
3. **Data Engineering:** Knowing how to clean, move, and store massive amounts of data.
4. **Software Principles:** Using Version Control (Git) and CI/CD to deploy models safely.

**Real-World Example:**
**Spotify.** An ML Engineer at Spotify doesn't just "build a model." They write **Python** code to handle millions of songs, use **Math** to calculate song similarity, and use **Software Engineering** to make sure the "Discover Weekly" playlist updates every Monday without crashing the app.`,
          quiz: {
            question: "Which software engineering principle is crucial for safe model deployment?",
            options: ["Graphic Design", "CI/CD (Continuous Integration/Deployment)", "Manual Testing only"],
            correctAnswer: 1,
            explanation: "CI/CD pipelines allow ML Engineers to automate the testing and deployment of models, ensuring that new updates don't break the existing application."
          },
          tasks: [
            { id: 't6', title: 'Skill Audit', description: 'List your current skills in Python, Math, and Software Engineering.', completed: false },
            { id: 't7', title: 'Job Search', description: 'Find an ML Engineer job posting and note the required skills.', completed: false }
          ],
          project: {
            title: "Skill Gap Analyzer",
            description: "A script to compare your skills against a target ML Engineer skill set.",
            code: `target_skills = {"Python", "Math", "Data Engineering", "CI/CD"}
my_skills = {"Python", "Math"}

missing = target_skills - my_skills
print(f"Skills to learn: {missing}")`,
            explanation: [
              "We define a set of required skills for an ML Engineer.",
              "We define a set of skills the user currently possesses.",
              "We use set subtraction to find the 'gap' in skills.",
              "The output tells the user exactly what they need to focus on next."
            ]
          },
          completed: false
        }
      ]
    },
    {
      id: 'math',
      title: '2. Mathematical Foundations',
      description: 'The core math required for understanding ML algorithms.',
      subTopics: [
        {
          id: 'linear-algebra',
          title: 'Linear Algebra',
          description: 'Matrices, vectors, and tensors.',
          content: `### Why Linear Algebra?
In Machine Learning, computers don't see "images" or "words"—they only see **numbers**. Linear Algebra is the math we use to organize those numbers.

**Step-by-Step Concepts:**
1. **Scalars:** A single number (e.g., the price of a house: $300,000).
2. **Vectors:** A list of numbers (e.g., [Price, Square Feet, Number of Rooms]).
3. **Matrices:** A table of numbers (e.g., a list of 100 different houses and their features).
4. **Tensors:** A stack of matrices (e.g., a color image is a stack of 3 matrices: Red, Green, and Blue).

**Real-World Example:**
**Digital Photos.** Every photo on your phone is a **Matrix**. Each "pixel" is a number representing a color. When you apply a "Filter" on Instagram, you are actually doing a **Matrix Operation** (multiplication) to change those numbers!`,
          quiz: {
            question: "In Linear Algebra, what is a 2D table of numbers called?",
            options: ["Scalar", "Vector", "Matrix"],
            correctAnswer: 2,
            explanation: "A Matrix is a 2D array or table of numbers. A Scalar is 0D (single number) and a Vector is 1D (a list)."
          },
          tasks: [
            { id: 't8', title: 'NumPy Array Creation', description: 'Create a 3x3 matrix using NumPy.', completed: false }
          ],
          codeExample: 'import numpy as np\n\n# Vector\nv = np.array([1, 2, 3])\n# Matrix\nm = np.array([[1, 2], [3, 4]])\n# Tensor (3D Array)\nt = np.array([[[1, 2], [3, 4]], [[5, 6], [7, 8]]])',
          project: {
            title: "The 'Brightness' Image Filter",
            description: "Learn how Linear Algebra is used to brighten an image by adding a scalar to a matrix.",
            code: `import numpy as np

# A 3x3 'Image' (Matrix of pixels)
image = np.array([
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
])

# Brightness factor (Scalar)
brightness = 50

# Adding scalar to matrix (Linear Algebra!)
bright_image = image + brightness

print("Original Image:")
print(image)
print("\\nBrightened Image:")
print(bright_image)`,
            explanation: [
              "We import NumPy, the standard library for Linear Algebra in Python.",
              "We create a 3x3 matrix representing a tiny grayscale image where numbers are pixel values.",
              "We define a 'scalar' (a single number) which represents how much we want to brighten the image.",
              "We perform matrix addition. NumPy adds the scalar to every single number in the matrix automatically.",
              "The result is a new matrix where every pixel is 50 units brighter!"
            ]
          },
          completed: false
        },
        {
          id: 'matrix-ops',
          title: 'Matrix Operations',
          description: 'Multiplication, Determinants, and Inverses.',
          content: `### Matrix Operations: The Math of AI
When an AI "thinks," it is actually doing thousands of matrix multiplications.

**Step-by-Step Operations:**
1. **Addition:** Adding two matrices (like combining two lists of prices).
2. **Multiplication (Dot Product):** This is the most important! It's how inputs (like pixels) are combined with "weights" to make a prediction.
3. **Transpose:** Flipping a matrix (turning rows into columns).
4. **Inverse:** Like "dividing" for matrices, used in some advanced algorithms.

**Real-World Example:**
**Google Maps.** When Google calculates the fastest route, it uses matrices to represent all the roads and intersections. It performs matrix operations to find the shortest path between two points.`,
          quiz: {
            question: "Which operation is most critical for combining inputs with weights in AI?",
            options: ["Matrix Addition", "Matrix Multiplication (Dot Product)", "Matrix Transpose"],
            correctAnswer: 1,
            explanation: "Matrix multiplication is the workhorse of AI. It's how neural networks combine input data with learned weights to make predictions."
          },
          tasks: [
            { id: 't9', title: 'Matrix Multiplication', description: 'Perform a dot product between two 2x2 matrices.', completed: false }
          ],
          codeExample: 'A = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\nC = np.dot(A, B) # Matrix multiplication',
          project: {
            title: "Simple Neural Layer Simulation",
            description: "Simulate a single layer of a neural network using matrix multiplication.",
            code: `import numpy as np

# Inputs (e.g., pixel values)
inputs = np.array([0.5, 0.8])

# Weights (learned patterns)
weights = np.array([
    [0.2, 0.7],
    [0.5, 0.1]
])

# Output = Inputs dot Weights
output = np.dot(inputs, weights)
print(f"Layer Output: {output}")`,
            explanation: [
              "We define an input vector representing some data.",
              "We define a weight matrix representing the 'knowledge' of the layer.",
              "We use the dot product to combine inputs and weights.",
              "The result is the output of this simple neural layer."
            ]
          },
          completed: false
        },
        {
          id: 'calculus',
          title: 'Calculus',
          description: 'Gradients and optimization.',
          content: `### Calculus: The "Optimizer"
Calculus helps us answer the question: "How should I change my model to make it less wrong?"

**Step-by-Step Concepts:**
1. **Derivatives:** A way to measure how much a function changes.
2. **Partial Derivatives:** Measuring change when you have many different inputs (like age, weight, and height).
3. **Gradients:** A vector of partial derivatives. It points in the direction of the "steepest" increase.
4. **Gradient Descent:** The most famous algorithm in ML! It uses gradients to "walk downhill" to find the lowest possible error.

**Real-World Example:**
**Adjusting a Shower.** When you turn the handle to get the perfect temperature, you are doing "Gradient Descent." You feel the water (Error), and you adjust the handle (Weights) based on how far you are from the perfect temperature.`,
          quiz: {
            question: "Which algorithm uses gradients to find the lowest possible error in ML?",
            options: ["Linear Regression", "Gradient Descent", "Standard Deviation"],
            correctAnswer: 1,
            explanation: "Gradient Descent is the optimization algorithm that uses gradients (derivatives) to iteratively update model weights and minimize error."
          },
          tasks: [
            { id: 't10', title: 'Gradient Descent Visualization', description: 'Research how gradient descent works visually.', completed: false }
          ],
          project: {
            title: "Manual Gradient Step",
            description: "Simulate one step of gradient descent to minimize a simple error function.",
            code: `weight = 10.0
gradient = 2.0 # Direction of error
learning_rate = 0.1

# Update weight: weight = weight - (lr * gradient)
new_weight = weight - (learning_rate * gradient)
print(f"Old Weight: {weight}, New Weight: {new_weight}")`,
            explanation: [
              "We start with an initial weight value.",
              "We assume a gradient value (the direction of the error).",
              "We define a learning rate to control the step size.",
              "We update the weight by moving in the opposite direction of the gradient.",
              "This shows how models 'learn' by iteratively reducing error."
            ]
          },
          completed: false
        },
        {
          id: 'statistics',
          title: 'Statistics & Probability',
          description: 'Descriptive and Inferential statistics.',
          content: `### Statistics: The Language of Data
Statistics helps us understand if our data is meaningful or just "noise."

**Step-by-Step Concepts:**
1. **Mean, Median, Mode:** Finding the "average" or "middle" of your data.
2. **Standard Deviation:** Measuring how "spread out" your data is.
3. **Probability:** The chance of something happening (e.g., "What is the chance this email is spam?").
4. **Bayes Theorem:** A formula for updating your beliefs when you get new evidence.

**Real-World Example:**
**Weather Apps.** When your phone says there is a "70% chance of rain," it is using **Probability** and **Statistics** based on historical data from similar days in the past.`,
          quiz: {
            question: "Which statistical metric measures how 'spread out' your data is?",
            options: ["Mean", "Median", "Standard Deviation"],
            correctAnswer: 2,
            explanation: "Standard Deviation measures the amount of variation or dispersion in a set of values."
          },
          tasks: [
            { id: 't11', title: 'Calculate Mean/Median', description: 'Calculate the mean and median of [10, 20, 30, 40, 100].', completed: false }
          ],
          project: {
            title: "Outlier Detector",
            description: "A simple script to detect outliers in a dataset using standard deviation.",
            code: `import numpy as np

data = [10, 12, 11, 13, 100, 11, 12]
mean = np.mean(data)
std = np.std(data)

# Anything more than 2 standard deviations away is an outlier
outliers = [x for x in data if abs(x - mean) > 2 * std]
print(f"Detected Outliers: {outliers}")`,
            explanation: [
              "We define a dataset with one obvious outlier (100).",
              "We calculate the mean and standard deviation of the data.",
              "We define a threshold (2 standard deviations) to identify outliers.",
              "We filter the data to find points that exceed this threshold.",
              "This is a common technique used in data cleaning."
            ]
          },
          completed: false
        }
      ]
    },
    {
      id: 'programming',
      title: '3. Programming Fundamentals',
      description: 'Python and essential libraries for data science.',
      subTopics: [
        {
          id: 'python-basics',
          title: 'Python for ML',
          description: 'Syntax, Data Structures, and OOP.',
          content: `### Why Python for ML?
Python is the #1 language for ML because it is easy to read (like English) and has amazing "libraries" (pre-written code) that do the hard math for you.

**Step-by-Step Learning:**
1. **Variables:** Storing data (e.g., \`age = 25\`).
2. **Lists:** Storing groups of data (e.g., \`prices = [10, 20, 30]\`).
3. **Functions:** Reusable blocks of code (e.g., \`def calculate_tax(price): ...\`).
4. **Libraries:** Importing tools like NumPy or Pandas to handle big data.

**Real-World Example:**
**Spam Filters.** A simple Python script can look at the words in an email. If it sees words like "Winner" or "Free Money" too many times, it uses a function to move that email to the "Spam" folder.`,
          quiz: {
            question: "Why is Python the preferred language for Machine Learning?",
            options: ["It is the fastest language to execute", "It has a large ecosystem of ML libraries and is easy to read", "It is the only language that supports math"],
            correctAnswer: 1,
            explanation: "Python's readability and its massive collection of libraries (like NumPy, Pandas, and Scikit-Learn) make it the industry standard for ML."
          },
          codeExample: 'class Model:\n    def __init__(self):\n        self.weights = 0\n    def predict(self, x):\n        return x * self.weights',
          tasks: [
            { id: 't4', title: 'Write a Python Function', description: 'Create a function that takes a number and returns its square.', completed: false },
            { id: 't5', title: 'Install Python', description: 'Ensure you have Python and VS Code installed on your local machine.', completed: false }
          ],
          project: {
            title: "Simple Price Calculator",
            description: "Build a mini project that uses Python variables and functions to calculate the total price of items.",
            code: `def calculate_total(prices, tax_rate):
    # Step 1: Sum the prices
    subtotal = sum(prices)
    
    # Step 2: Calculate tax
    tax_amount = subtotal * tax_rate
    
    # Step 3: Return total
    return subtotal + tax_amount

# Data
item_prices = [10.99, 5.50, 20.00]
tax = 0.08 # 8% tax

# Execution
total = calculate_total(item_prices, tax)
print(f"The total price is: \${total:.2f}")`,
            explanation: [
              "We define a function called 'calculate_total' that takes a list of prices and a tax rate.",
              "Inside the function, we use the built-in 'sum()' function to add up all the prices in the list.",
              "We calculate the tax amount by multiplying the subtotal by the tax rate.",
              "The function returns the final total (subtotal + tax).",
              "We then create a list of prices and a tax variable to test our function.",
              "Finally, we call the function and use an 'f-string' to print the result formatted to 2 decimal places."
            ]
          },
          completed: false
        },
        {
          id: 'numpy',
          title: 'NumPy',
          description: 'Numerical computing with arrays.',
          content: `### NumPy: The Foundation of ML
NumPy (Numerical Python) is the library that makes math in Python fast. It handles "Arrays" which are like lists but much more powerful.

**Step-by-Step Features:**
1. **Arrays:** Storing data in a way that the computer can process instantly.
2. **Broadcasting:** Performing math on every number in an array at once (e.g., multiplying 1,000 numbers by 2).
3. **Vectorization:** Running operations without using slow "for loops."
4. **Integration:** Almost every other ML library (like Pandas or Scikit-Learn) is built on top of NumPy.

**Real-World Example:**
**Digital Audio.** When you adjust the volume on your computer, a **NumPy-like** operation is happening. The audio is a long array of numbers (sound waves), and the volume slider multiplies every single number in that array by a scalar to make the sound louder or quieter.`,
          quiz: {
            question: "What is the core data structure in NumPy?",
            options: ["Python List", "ndArray (n-dimensional array)", "DataFrame"],
            correctAnswer: 1,
            explanation: "The ndarray is the heart of NumPy. It allows for high-performance numerical operations that are much faster than standard Python lists."
          },
          tasks: [
            { id: 't12', title: 'Array Reshaping', description: 'Create a 1D array of 12 elements and reshape it into a 3x4 matrix.', completed: false }
          ],
          project: {
            title: "Vectorized Operations",
            description: "Compare the speed of a standard Python loop vs. a NumPy vectorized operation.",
            code: `import numpy as np
import time

# Large array
arr = np.random.rand(1000000)

# Python Loop
start = time.time()
result_loop = [x * 2 for x in arr]
print(f"Loop time: {time.time() - start:.4f}s")

# NumPy Vectorization
start = time.time()
result_np = arr * 2
print(f"NumPy time: {time.time() - start:.4f}s")`,
            explanation: [
              "We create a large array of 1 million random numbers.",
              "We measure the time it takes to multiply every number by 2 using a standard Python list comprehension.",
              "We then measure the time it takes using NumPy's built-in vectorized multiplication.",
              "You will see that NumPy is significantly faster because it uses optimized C code under the hood."
            ]
          },
          completed: false
        },
        {
          id: 'pandas',
          title: 'Pandas',
          description: 'Data manipulation and analysis.',
          content: `### Pandas: The "Excel" of Python
Pandas is a library that lets you handle data in tables (called DataFrames), just like you would in Microsoft Excel.

**Step-by-Step Tools:**
1. **DataFrames:** The main table structure.
2. **Filtering:** Selecting only the rows you want (e.g., "Show me all users over age 30").
3. **Grouping:** Aggregating data (e.g., "What is the average price for each category?").
4. **Merging:** Combining two different tables into one.

**Real-World Example:**
**E-commerce Analysis.** A store like **Amazon** uses Pandas to analyze sales. They can quickly see which products sold the most in a specific city by "Grouping" the data by "City" and "Product."`,
          quiz: {
            question: "In Pandas, what is the primary table-like data structure called?",
            options: ["Series", "DataFrame", "Matrix"],
            correctAnswer: 1,
            explanation: "A DataFrame is a 2rd-dimensional, size-mutable, potentially heterogeneous tabular data structure with labeled axes (rows and columns)."
          },
          tasks: [
            { id: 't13', title: 'Load a CSV', description: 'Find a small CSV online and load it into a Pandas DataFrame.', completed: false }
          ],
          codeExample: 'import pandas as pd\ndf = pd.read_csv("data.csv")\nprint(df.describe())',
          project: {
            title: "Data Filtering & Analysis",
            description: "Use Pandas to filter a dataset and calculate basic statistics.",
            code: `import pandas as pd

data = {
    'Name': ['Alice', 'Bob', 'Charlie', 'David'],
    'Age': [25, 30, 35, 40],
    'Salary': [50000, 60000, 70000, 80000]
}
df = pd.DataFrame(data)

# Filter: Users over 30
over_30 = df[df['Age'] > 30]
print("Users over 30:")
print(over_30)

# Average Salary
avg_salary = df['Salary'].mean()
print(f"\\nAverage Salary: \${avg_salary}")`,
            explanation: [
              "We create a dictionary and convert it into a Pandas DataFrame.",
              "We use boolean indexing to filter the rows where 'Age' is greater than 30.",
              "We use the '.mean()' method to calculate the average of the 'Salary' column.",
              "This demonstrates how Pandas makes data manipulation intuitive and fast."
            ]
          },
          completed: false
        },
        {
          id: 'visualization',
          title: 'Matplotlib & Seaborn',
          description: 'Data visualization.',
          content: `### Visualization: Seeing the Patterns
Data visualization is the art of turning boring numbers into pictures that tell a story.

**Step-by-Step Tools:**
1. **Matplotlib:** The "Grandfather" of Python plotting. It can create almost any chart.
2. **Seaborn:** A more beautiful library built on top of Matplotlib. It makes complex statistical charts easy.
3. **Scatter Plots:** Great for seeing relationships between two things (e.g., Height vs. Weight).
4. **Histograms:** Perfect for seeing the "distribution" of your data (e.g., How many people are in each age group?).

**Real-World Example:**
**Fitness Trackers.** Apps like **Apple Health** or **Strava** use visualization to show your progress. They take thousands of data points (your heart rate every second) and turn them into a simple line graph so you can see exactly when you were working the hardest.`,
          quiz: {
            question: "Which type of chart is best for seeing the 'distribution' of a single variable?",
            options: ["Scatter Plot", "Line Graph", "Histogram"],
            correctAnswer: 2,
            explanation: "A Histogram is the standard way to visualize the distribution of a numeric variable by grouping data into 'bins'."
          },
          tasks: [
            { id: 't14', title: 'Create a Line Plot', description: 'Plot a simple line graph of [1, 2, 3, 4] vs [1, 4, 9, 16].', completed: false }
          ],
          project: {
            title: "Visualizing Distributions",
            description: "Create a histogram to visualize the distribution of random data.",
            code: `import matplotlib.pyplot as plt
import numpy as np

# Generate 1000 random numbers from a normal distribution
data = np.random.randn(1000)

plt.hist(data, bins=30, color='skyblue', edgecolor='black')
plt.title("Normal Distribution Histogram")
plt.xlabel("Value")
plt.ylabel("Frequency")
plt.show()`,
            explanation: [
              "We generate 1000 numbers that follow a 'Normal Distribution' (Bell Curve).",
              "We use 'plt.hist()' to create a histogram with 30 bins.",
              "We add labels and a title to make the chart readable.",
              "This helps us see the 'shape' of our data at a glance."
            ]
          },
          completed: false
        }
      ]
    },
    {
      id: 'data-prep',
      title: '4. Data Collection & Cleaning',
      description: 'Gathering and preprocessing data.',
      subTopics: [
        {
          id: 'data-sources',
          title: 'Data Sources & Formats',
          description: 'APIs, SQL, JSON, Parquet.',
          content: `### Data Sources: Where does it come from?
Before you can train a model, you need to collect data. Data lives in many different places and formats.

**Step-by-Step Sources:**
1. **APIs:** Fetching data from other websites (e.g., getting live stock prices from Yahoo Finance).
2. **SQL Databases:** Pulling structured data from a company's internal database.
3. **CSV/Excel:** The most common format for small datasets.
4. **JSON:** A common format for web data.
5. **Parquet:** A high-performance format used for "Big Data" (millions of rows).

**Real-World Example:**
**Uber.** To predict how long your ride will take, Uber collects data from **APIs** (Weather data), **SQL Databases** (Your past ride history), and **IoT Sensors** (Live GPS locations of all drivers).`,
          quiz: {
            question: "Which data format is optimized for high-performance 'Big Data' processing?",
            options: ["CSV", "JSON", "Parquet"],
            correctAnswer: 2,
            explanation: "Parquet is a columnar storage format that is much faster and more efficient for processing millions of rows than text-based formats like CSV or JSON."
          },
          tasks: [
            { id: 't15', title: 'Explore JSON', description: 'Find a public API (like OpenWeather) and look at its JSON response.', completed: false }
          ],
          project: {
            title: "JSON to DataFrame",
            description: "Simulate fetching JSON data and converting it into a Pandas DataFrame.",
            code: `import pandas as pd
import json

# Simulated JSON response from an API
json_data = '[{"id": 1, "temp": 22}, {"id": 2, "temp": 25}, {"id": 3, "temp": 19}]'

# Parse JSON
data = json.loads(json_data)

# Convert to DataFrame
df = pd.DataFrame(data)
print(df)`,
            explanation: [
              "We start with a string that represents a JSON response from a web API.",
              "We use the 'json.loads()' function to turn that string into a Python list of dictionaries.",
              "We then pass that list directly to 'pd.DataFrame()' to create a table.",
              "This is a very common workflow for ML Engineers collecting data from the web."
            ]
          },
          completed: false
        },
        {
          id: 'data-cleaning',
          title: 'Data Cleaning',
          description: 'Handling missing values and outliers.',
          content: `### Data Cleaning: Fixing the Mess
In the real world, data is messy. It has missing values, typos, and weird outliers.

**Step-by-Step Process:**
1. **Handling Missing Values:** Should you delete the row or fill it with the average?
2. **Removing Duplicates:** Making sure you don't count the same thing twice.
3. **Fixing Typos:** Changing "NYC" and "New York City" to be the same thing.
4. **Handling Outliers:** Deciding what to do with data that looks "impossible" (like a person who is 200 years old).

**Real-World Example:**
**Medical Records.** If a hospital is using ML to predict heart disease, they must clean the data first. If a patient's "Weight" is missing, the model might fail. A Data Scientist will use Python to fill that missing weight with a reasonable average.`,
          quiz: {
            question: "What is 'data cleaning'?",
            options: ["Deleting all data", "Fixing errors and missing values in data", "Buying a new computer"],
            correctAnswer: 1,
            explanation: "Data cleaning is the process of fixing or removing incorrect, corrupted, incorrectly formatted, duplicate, or incomplete data within a dataset."
          },
          tasks: [
            { id: 't16', title: 'Handle Missing Data', description: 'Use df.fillna() to replace NaN values in a DataFrame.', completed: false }
          ],
          project: {
            title: "The Missing Value Fixer",
            description: "A script that automatically identifies and fills missing values in a dataset.",
            code: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    'A': [1, 2, np.nan, 4],
    'B': [5, np.nan, np.nan, 8]
})

print("Original Data:")
print(df)

# Fill missing values with the mean of the column
df_cleaned = df.fillna(df.mean())

print("\\nCleaned Data (Filled with Mean):")
print(df_cleaned)`,
            explanation: [
              "We create a DataFrame with several 'NaN' (Not a Number) values.",
              "We use 'df.mean()' to calculate the average of each column.",
              "We use 'df.fillna()' to replace every missing value with its column's average.",
              "This ensures our ML model doesn't crash when it encounters missing data."
            ]
          },
          completed: false
        },
        {
          id: 'feature-engineering',
          title: 'Feature Engineering',
          description: 'Creating and selecting features.',
          content: `### Feature Engineering: The Secret Sauce
Feature Engineering is the process of using your human knowledge to create new "clues" (features) for the model to learn from.

**Step-by-Step Techniques:**
1. **Creating New Features:** If you have "Date of Birth," you can create a new feature called "Age."
2. **One-Hot Encoding:** Turning categories (like "Red", "Blue") into numbers (1 and 0).
3. **Binning:** Grouping continuous numbers into categories (e.g., turning 0-18 into "Minor" and 19+ into "Adult").
4. **Feature Selection:** Removing features that are useless or confusing to the model.

**Real-World Example:**
**Credit Card Fraud.** A model might look at a transaction. A human "Feature Engineer" might create a new feature called "Is this transaction in a different country than the last one?" This new clue is much more helpful than just looking at the raw transaction amount.`,
          quiz: {
            question: "What is the process of creating a new feature like 'Age' from 'Date of Birth' called?",
            options: ["Data Cleaning", "Feature Engineering", "Scaling"],
            correctAnswer: 1,
            explanation: "Feature Engineering is using domain knowledge to create new features (clues) that help the machine learning model learn better."
          },
          tasks: [
            { id: 't17', title: 'One-Hot Encoding', description: 'Research how pd.get_dummies() works for categorical data.', completed: false }
          ],
          project: {
            title: "Feature Creator",
            description: "Create a new 'Age Group' feature from raw age data.",
            code: `import pandas as pd

df = pd.DataFrame({'Age': [12, 25, 45, 70]})

def categorize_age(age):
    if age < 18: return 'Child'
    if age < 60: return 'Adult'
    return 'Senior'

df['Age_Group'] = df['Age'].apply(categorize_age)
print(df)`,
            explanation: [
              "We start with a simple list of ages.",
              "We define a logic function that maps an age to a category.",
              "We use the '.apply()' method to run that function on every row in the 'Age' column.",
              "The result is a new 'Feature' that might be more useful for certain models than the raw age."
            ]
          },
          completed: false
        },
        {
          id: 'scaling',
          title: 'Scaling & Normalization',
          description: 'StandardScaler and MinMaxScaler.',
          content: `### Scaling: Leveling the Playing Field
Imagine you have two features: "Age" (0 to 100) and "Salary" (0 to 1,000,000). The model might think Salary is more important just because the numbers are bigger! Scaling fixes this.

**Step-by-Step Methods:**
1. **Normalization (Min-Max Scaling):** Squishing all numbers to be between 0 and 1.
2. **Standardization (Z-score):** Centering the numbers around 0 based on the average.
3. **Why it matters:** It helps the "Gradient Descent" algorithm walk downhill much faster and more accurately.

**Real-World Example:**
**House Price Prediction.** If you have "Number of Bedrooms" (1-5) and "Square Footage" (500-5000), you must scale them. Without scaling, the model might ignore the number of bedrooms entirely because the square footage numbers are so much larger.`,
          quiz: {
            question: "Why is scaling important in machine learning?",
            options: ["To make the data take up less disk space", "To prevent features with larger numeric ranges from dominating the model", "To remove missing values"],
            correctAnswer: 1,
            explanation: "Scaling ensures that all features contribute equally to the model's decision, regardless of their original numeric range (e.g., 0-1 vs 0-1,000,000)."
          },
          tasks: [
            { id: 't18', title: 'Manual Scaling', description: 'Scale [10, 20, 30] to be between 0 and 1 manually.', completed: false }
          ],
          codeExample: 'from sklearn.preprocessing import StandardScaler\nscaler = StandardScaler()\nX_scaled = scaler.fit_transform(X)',
          project: {
            title: "The Scaler Comparison",
            description: "Compare raw data vs. Standardized data using Scikit-Learn.",
            code: `from sklearn.preprocessing import StandardScaler
import numpy as np

data = np.array([[100], [200], [300], [1000]])
scaler = StandardScaler()

scaled_data = scaler.fit_transform(data)

print("Original Data:")
print(data.flatten())
print("\\nStandardized Data (Mean=0, Std=1):")
print(scaled_data.flatten())`,
            explanation: [
              "We define a dataset where one number (1000) is much larger than the others.",
              "We initialize the 'StandardScaler' from Scikit-Learn.",
              "We use 'fit_transform' to calculate the mean/std and scale the data in one step.",
              "The output shows the data centered around 0, making it easier for models to process."
            ]
          },
          completed: false
        }
      ]
    },
    {
      id: 'supervised',
      title: '5. Supervised Learning',
      description: 'Classification and Regression algorithms.',
      subTopics: [
        {
          id: 'linear-regression',
          title: 'Linear Regression',
          description: 'Predicting continuous values.',
          content: `### Linear Regression: Predicting the Future
Linear Regression is the most basic algorithm. It tries to draw a straight line through your data points to predict a number.

**Step-by-Step Logic:**
1. **The Line:** It follows the formula \`y = mx + b\`.
2. **The Goal:** Find the line that is "closest" to all the data points.
3. **The Error:** We measure the distance between the line and the actual points (called "Residuals").
4. **The Prediction:** Once you have the line, you can plug in a new \`x\` (e.g., House Size) to get a predicted \`y\` (e.g., House Price).

**Real-World Example:**
**Salary Prediction.** A company can use Linear Regression to predict a new employee's salary based on their "Years of Experience." The more years of experience (x), the higher the predicted salary (y).`,
          quiz: {
            question: "What is the basic mathematical formula for a straight line in Linear Regression?",
            options: ["y = ax^2 + bx + c", "y = mx + b", "y = log(x)"],
            correctAnswer: 1,
            explanation: "Linear Regression tries to fit a straight line, which follows the classic slope-intercept form: y = mx + b."
          },
          tasks: [
            { id: 't19', title: 'Fit a Line', description: 'Use Scikit-Learn to fit a Linear Regression model to a small dataset.', completed: false }
          ],
          codeExample: 'from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)',
          project: {
            title: "House Price Predictor",
            description: "Predict house prices based on square footage using Linear Regression.",
            code: `from sklearn.linear_model import LinearRegression
import numpy as np

# Square footage (X) and Price in $1000s (y)
X = np.array([[1000], [1500], [2000], [2500]])
y = np.array([200, 300, 400, 500])

model = LinearRegression()
model.fit(X, y)

# Predict price for a 1800 sq ft house
prediction = model.predict([[1800]])
print(f"Predicted Price: \${prediction[0]:.2f}k")`,
            explanation: [
              "We define our input feature (Square Footage) and target variable (Price).",
              "We initialize and 'fit' the Linear Regression model to our data.",
              "The model learns the relationship (the slope and intercept of the line).",
              "We then use the model to predict the price for a house size it hasn't seen before."
            ]
          },
          completed: false
        },
        {
          id: 'logistic-regression',
          title: 'Logistic Regression',
          description: 'Binary classification.',
          content: `### Logistic Regression: Yes or No?
Despite the name, Logistic Regression is used for **Classification** (predicting a category), not regression. It answers "Yes/No" questions.

**Step-by-Step Logic:**
1. **The S-Curve (Sigmoid):** Instead of a straight line, it uses a curve that squashes all outputs between 0 and 1.
2. **Probability:** The output is a probability (e.g., 0.85 means there's an 85% chance the answer is "Yes").
3. **The Threshold:** Usually, if the probability is > 0.5, we say "Yes." If it's < 0.5, we say "No."

**Real-World Example:**
**Spam Detection.** When an email arrives, Logistic Regression calculates the probability that it is spam. If the probability is 0.99, it goes straight to the Spam folder.`,
          quiz: {
            question: "What is the primary use of Logistic Regression?",
            options: ["Predicting a continuous number (like price)", "Binary Classification (Yes/No)", "Grouping data into clusters"],
            correctAnswer: 1,
            explanation: "Despite its name, Logistic Regression is a classification algorithm used to predict the probability of a binary outcome (0 or 1, Yes or No)."
          },
          tasks: [
            { id: 't20', title: 'Binary Classification', description: 'Train a Logistic Regression model to predict if a student passes or fails.', completed: false }
          ],
          project: {
            title: "Spam or Ham?",
            description: "A simple simulation of a spam classifier using Logistic Regression.",
            code: `from sklearn.linear_model import LogisticRegression
import numpy as np

# Features: [Has 'Free', Has 'Winner'] (1 for Yes, 0 for No)
X = np.array([[1, 1], [0, 0], [1, 0], [0, 1]])
y = np.array([1, 0, 1, 0]) # 1 = Spam, 0 = Ham

model = LogisticRegression()
model.fit(X, y)

# Predict for a new email with 'Free' but not 'Winner'
new_email = np.array([[1, 0]])
prediction = model.predict(new_email)
probability = model.predict_proba(new_email)

print(f"Prediction: {'Spam' if prediction[0] == 1 else 'Ham'}")
print(f"Probability: {probability[0][1]:.2f}")`,
            explanation: [
              "We represent emails as simple numeric features (presence of keywords).",
              "We train the Logistic Regression model on these examples.",
              "The model calculates the probability of an email being spam.",
              "We use 'predict_proba' to see exactly how confident the model is in its 'Yes/No' answer."
            ]
          },
          completed: false
        },
        {
          id: 'decision-trees',
          title: 'Decision Trees & Random Forest',
          description: 'Tree-based models.',
          content: `### Decision Trees: The Flowchart
A Decision Tree is like a game of "20 Questions." It asks a series of Yes/No questions to reach a conclusion.

**Step-by-Step Logic:**
1. **The Root:** The first and most important question (e.g., "Is the animal a mammal?").
2. **The Branches:** The paths you take based on the answer.
3. **The Leaves:** The final answer or prediction.
4. **Random Forest:** A "Forest" is just a collection of many Decision Trees working together to get a more accurate answer.

**Real-World Example:**
**Bank Loan Approval.** A bank uses a Decision Tree to decide if you get a loan.
*   Question 1: Is your credit score > 700? (Yes)
*   Question 2: Is your income > $50k? (Yes)
*   Result: **Loan Approved!**`,
          quiz: {
            question: "What is a 'Random Forest'?",
            options: ["A single, very deep decision tree", "A collection of many decision trees working together", "A type of neural network"],
            correctAnswer: 1,
            explanation: "A Random Forest is an 'ensemble' method that combines the predictions of multiple decision trees to improve accuracy and prevent overfitting."
          },
          tasks: [
            { id: 't21', title: 'Visualize a Tree', description: 'Use plot_tree from sklearn to visualize a decision tree.', completed: false }
          ],
          project: {
            title: "The Loan Approval Tree",
            description: "Build a decision tree to automate loan approvals based on credit score and income.",
            code: `from sklearn.tree import DecisionTreeClassifier
import pandas as pd

# Data: [Credit Score, Income]
X = [[750, 60000], [600, 30000], [710, 45000], [580, 80000]]
y = ['Approve', 'Reject', 'Approve', 'Reject']

tree = DecisionTreeClassifier()
tree.fit(X, y)

# Test with a new applicant
new_applicant = [[690, 55000]]
result = tree.predict(new_applicant)
print(f"Loan Status: {result[0]}")`,
            explanation: [
              "We provide the model with examples of past loan decisions.",
              "The Decision Tree learns to ask the most important questions first (e.g., Credit Score).",
              "It builds a flowchart-like structure to reach a conclusion.",
              "This demonstrates how trees are highly interpretable and mimic human decision-making."
            ]
          },
          completed: false
        },
        {
          id: 'svm',
          title: 'Support Vector Machines',
          description: 'Finding the optimal hyperplane.',
          content: `### SVM: Drawing the Best Boundary
Support Vector Machines (SVM) are powerful models that try to find the "best" possible line (or boundary) to separate two groups.

**Step-by-Step Logic:**
1. **The Margin:** SVM doesn't just draw any line; it tries to find the line with the widest "gap" (margin) between the groups.
2. **Support Vectors:** These are the data points closest to the boundary. They are the most important points for the model.
3. **The Kernel Trick:** If the data can't be separated by a straight line, SVM can "warp" the space into higher dimensions to find a boundary.

**Real-World Example:**
**Handwriting Recognition.** SVMs are used to recognize handwritten digits (0-9). The model looks at the pixels and draws boundaries in a high-dimensional space to decide if a squiggle is a "2" or a "7."`,
          quiz: {
            question: "What are 'Support Vectors' in an SVM model?",
            options: ["The average of all data points", "The data points furthest from the boundary", "The data points closest to the decision boundary"],
            correctAnswer: 2,
            explanation: "Support Vectors are the critical data points that lie closest to the decision boundary (hyperplane). They define the position and orientation of the boundary."
          },
          tasks: [
            { id: 't22', title: 'SVM Kernels', description: 'Research the difference between Linear, RBF, and Polynomial kernels.', completed: false }
          ],
          project: {
            title: "The Boundary Finder",
            description: "Use SVM to find the optimal boundary between two groups of data.",
            code: `from sklearn.svm import SVC
import numpy as np

# Data points in 2D space
X = np.array([[1, 2], [5, 8], [1.5, 1.8], [8, 8], [1, 0.6], [9, 11]])
y = [0, 1, 0, 1, 0, 1] # Two distinct groups

model = SVC(kernel='linear')
model.fit(X, y)

# Predict for a point in the middle
print(f"Group for [4, 4]: {model.predict([[4, 4]])[0]}")`,
            explanation: [
              "We define two groups of points that are physically separated in space.",
              "We use a Linear SVM to find the 'Hyperplane' (a line in 2D) that separates them with the widest margin.",
              "The model identifies the 'Support Vectors' (the points closest to the line) to define the boundary.",
              "This shows how SVMs are excellent for finding clear separations in data."
            ]
          },
          completed: false
        }
      ]
    },
    {
      id: 'unsupervised',
      title: '6. Unsupervised Learning',
      description: 'Clustering and Dimensionality Reduction.',
      subTopics: [
        {
          id: 'clustering',
          title: 'Clustering (K-Means)',
          description: 'Grouping similar data points.',
          content: `### Clustering: Finding Hidden Groups
Clustering is like sorting a big pile of mixed-up LEGOs into groups by color or shape, without being told what the groups are.

**Step-by-Step Logic (K-Means):**
1. **Pick K:** Decide how many groups you want (e.g., K=3).
2. **Place Centroids:** Put 3 "center points" in the data.
3. **Assign Points:** Each data point joins the group of the closest center point.
4. **Move Centers:** Move the center points to the middle of their new groups.
5. **Repeat:** Keep doing this until the groups stop changing.

**Real-World Example:**
**Customer Segmentation.** A company like **Spotify** uses clustering to group listeners. They might find a group of "Late Night Jazz Listeners" and another group of "Morning Workout Pop Listeners," allowing them to create better playlists for each group.`,
          quiz: {
            question: "In the K-Means algorithm, what does 'K' represent?",
            options: ["The number of features in the data", "The number of clusters (groups) you want to find", "The number of iterations to run"],
            correctAnswer: 1,
            explanation: "K is a hyperparameter that specifies the number of clusters the algorithm should attempt to identify in the dataset."
          },
          tasks: [
            { id: 't23', title: 'Find K', description: 'Research the "Elbow Method" for choosing the best K in K-Means.', completed: false }
          ],
          codeExample: 'from sklearn.cluster import KMeans\nkmeans = KMeans(n_clusters=3)\nkmeans.fit(X)',
          project: {
            title: "Customer Segmenter",
            description: "Group customers into clusters based on their spending habits.",
            code: `from sklearn.cluster import KMeans
import numpy as np

# Data: [Annual Income, Spending Score]
X = np.array([
    [15, 39], [15, 81], [16, 6], [16, 77], [17, 40],
    [80, 90], [85, 85], [90, 95], [75, 80], [88, 92]
])

kmeans = KMeans(n_clusters=2, n_init=10)
kmeans.fit(X)

print("Cluster Assignments:")
print(kmeans.labels_)`,
            explanation: [
              "We have data for two types of customers: low spenders and high spenders.",
              "We tell K-Means to find 2 distinct groups (K=2).",
              "The algorithm iteratively finds the center of each group and assigns customers to them.",
              "This is a powerful tool for businesses to understand their different customer types."
            ]
          },
          completed: false
        },
        {
          id: 'pca',
          title: 'Principal Component Analysis (PCA)',
          description: 'Reducing dimensions.',
          content: `### PCA: Simplifying the Complex
PCA is a technique used to "squash" data with many features into just a few features, while keeping the most important information.

**Step-by-Step Logic:**
1. **High Dimensions:** Imagine you have 100 features for every user. It's impossible to visualize!
2. **Finding Variance:** PCA finds the directions where the data is most "spread out."
3. **Principal Components:** It creates new, artificial features that capture the most "essence" of the original 100 features.
4. **Compression:** You can now represent your 100-feature data with just 2 or 3 "Principal Components."

**Real-World Example:**
**Facial Recognition.** A high-resolution photo has millions of pixels (dimensions). PCA is used to find the "Eigenfaces"—the 50-100 most important patterns that make a face unique—allowing the computer to recognize you instantly without processing every single pixel.`,
          quiz: {
            question: "What is the main goal of Principal Component Analysis (PCA)?",
            options: ["To increase the number of features", "To reduce the number of dimensions (features) while keeping important info", "To predict a target variable"],
            correctAnswer: 1,
            explanation: "PCA is a dimensionality reduction technique. It simplifies complex data by transforming many features into a few 'Principal Components'."
          },
          tasks: [
            { id: 't24', title: 'Variance Ratio', description: 'Check the explained_variance_ratio_ after running PCA.', completed: false }
          ],
          project: {
            title: "Dimension Crusher",
            description: "Reduce a 3D dataset down to 2D using PCA.",
            code: `from sklearn.decomposition import PCA
import numpy as np

# 3D Data (x, y, z)
X = np.array([
    [1, 2, 3],
    [2, 3, 4],
    [3, 4, 5],
    [10, 11, 12]
])

pca = PCA(n_components=2)
X_reduced = pca.fit_transform(X)

print("Original Shape:", X.shape)
print("Reduced Shape:", X_reduced.shape)
print("\\nReduced Data:")
print(X_reduced)`,
            explanation: [
              "We start with data that has 3 features (3 dimensions).",
              "We use PCA to find the 2 most important 'directions' in the data.",
              "The algorithm projects the 3D data onto a 2D plane.",
              "This allows us to visualize or process complex data much more easily while losing very little information."
            ]
          },
          completed: false
        }
      ]
    },
    {
      id: 'evaluation',
      title: '7. Model Evaluation',
      description: 'Metrics and Validation techniques.',
      subTopics: [
        {
          id: 'metrics',
          title: 'Evaluation Metrics',
          description: 'Accuracy, Precision, Recall, F1.',
          content: `### Metrics: How Good is My Model?
Accuracy isn't everything. Depending on the problem, different metrics matter more.

**Step-by-Step Metrics:**
1. **Accuracy:** The percentage of correct guesses. (Good for balanced data).
2. **Precision:** "When I say it's Spam, how often am I right?" (Important for Spam filters).
3. **Recall:** "Of all the actual Spam, how much did I catch?" (Critical for Cancer detection).
4. **F1-Score:** A balance between Precision and Recall.

**Real-World Example:**
**COVID-19 Testing.** In a medical test, **Recall** is the most important. We would rather have a "False Positive" (telling someone they are sick when they aren't) than a "False Negative" (letting a sick person go home and spread the virus).`,
          quiz: {
            question: "Which metric answers: 'Of all the actual positive cases, how many did the model correctly catch?'",
            options: ["Accuracy", "Precision", "Recall"],
            correctAnswer: 2,
            explanation: "Recall (also called Sensitivity) measures the ability of a model to find all the relevant cases within a dataset."
          },
          tasks: [
            { id: 't25', title: 'Confusion Matrix', description: 'Calculate a confusion matrix for a binary classification result.', completed: false }
          ],
          project: {
            title: "The Metric Calculator",
            description: "Manually calculate Accuracy, Precision, and Recall from a set of predictions.",
            code: `y_true = [1, 0, 1, 1, 0, 1]
y_pred = [1, 0, 0, 1, 0, 1]

tp = sum((t == 1 and p == 1) for t, p in zip(y_true, y_pred))
fp = sum((t == 0 and p == 1) for t, p in zip(y_true, y_pred))
fn = sum((t == 1 and p == 0) for t, p in zip(y_true, y_pred))

precision = tp / (tp + fp)
recall = tp / (tp + fn)

print(f"Precision: {precision:.2f}")
print(f"Recall: {recall:.2f}")`,
            explanation: [
              "We define the ground truth (y_true) and the model's predictions (y_pred).",
              "We manually count True Positives (TP), False Positives (FP), and False Negatives (FN).",
              "We use the standard formulas to calculate Precision and Recall.",
              "This helps you understand exactly what these metrics represent beyond just a single number."
            ]
          },
          completed: false
        },
        {
          id: 'cross-val',
          title: 'K-Fold Cross Validation',
          description: 'Robust model testing.',
          content: `### Cross-Validation: The Ultimate Test
How do you know your model will work on data it has never seen before? You use Cross-Validation.

**Step-by-Step Logic:**
1. **Split:** Divide your data into K equal parts (e.g., K=5).
2. **Train & Test:** Train on 4 parts, and test on the 5th part.
3. **Rotate:** Repeat this 5 times, using a different part as the "test" set each time.
4. **Average:** Average the results to get a robust score that isn't just "lucky."

**Real-World Example:**
**Standardized Testing.** Imagine a student taking 5 different practice exams. If they only take one and get a 90%, they might have been lucky. If they take 5 different ones and average 90%, we are much more confident in their actual knowledge!`,
          quiz: {
            question: "Why do we use K-Fold Cross Validation?",
            options: ["To make the model train faster", "To get a more robust and reliable estimate of model performance", "To reduce the size of the dataset"],
            correctAnswer: 1,
            explanation: "By testing the model on multiple different 'folds' of the data, we ensure that its performance isn't just due to a lucky split of the data."
          },
          tasks: [
            { id: 't26', title: 'Run Cross-Val', description: 'Use cross_val_score from sklearn on a dataset.', completed: false }
          ],
          project: {
            title: "The Robust Evaluator",
            description: "Compare a single train-test split vs. K-Fold Cross Validation.",
            code: `from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression

X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=200)

# Single Split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model.fit(X_train, y_train)
print(f"Single Split Score: {model.score(X_test, y_test):.2f}")

# K-Fold (K=5)
scores = cross_val_score(model, X, y, cv=5)
print(f"K-Fold Average Score: {scores.mean():.2f}")`,
            explanation: [
              "We load the classic Iris dataset.",
              "We first perform a standard 80/20 train-test split and see the result.",
              "We then use 'cross_val_score' to automatically perform 5-fold cross-validation.",
              "The average score from K-Fold is a much more reliable indicator of how the model will perform on new data."
            ]
          },
          completed: false
        }
      ]
    },
    {
      id: 'deep-learning',
      title: '8. Deep Learning',
      description: 'Neural Networks and Architectures.',
      subTopics: [
        {
          id: 'nn-basics',
          title: 'Neural Network Basics',
          description: 'Perceptrons and Backpropagation.',
          content: `### Neural Networks: Inspired by the Brain
Neural Networks are the foundation of Deep Learning. They are made of "layers" of artificial neurons.

**Step-by-Step Logic:**
1. **Input Layer:** Where the data enters (e.g., pixels of an image).
2. **Hidden Layers:** Where the "thinking" happens. Each neuron has a "weight" that it multiplies by the input.
3. **Activation Function:** A "gate" that decides if the neuron should fire (send its signal to the next layer).
4. **Output Layer:** The final prediction (e.g., "This is a picture of a dog").

**Real-World Example:**
**Face ID.** When you unlock your iPhone, a Neural Network looks at the points on your face. It passes that data through many layers to decide if the face it sees matches the owner's face stored in the phone.`,
          quiz: {
            question: "In a Neural Network, where does the actual 'thinking' (weight multiplication) happen?",
            options: ["Input Layer", "Hidden Layers", "Output Layer"],
            correctAnswer: 1,
            explanation: "The Hidden Layers are where the network learns complex patterns by adjusting weights and biases during training."
          },
          tasks: [
            { id: 't27', title: 'Activation Functions', description: 'Research ReLU, Sigmoid, and Tanh activation functions.', completed: false }
          ],
          project: {
            title: "The Simple Neuron",
            description: "Build a single artificial neuron with a Sigmoid activation function.",
            code: `import numpy as np

def sigmoid(x):
    return 1 / (1 + np.exp(-x))

inputs = np.array([0.5, 0.3])
weights = np.array([0.4, 0.7])
bias = -0.2

# Output = Sigmoid( (Inputs * Weights) + Bias )
z = np.dot(inputs, weights) + bias
output = sigmoid(z)

print(f"Neuron Output: {output:.4f}")`,
            explanation: [
              "We define the Sigmoid function, which 'squashes' any number between 0 and 1.",
              "We define inputs, weights, and a bias (the basic components of a neuron).",
              "We calculate the weighted sum and add the bias.",
              "We pass the result through the activation function to get the final output.",
              "This is the fundamental building block of all deep learning models."
            ]
          },
          completed: false
        },
        {
          id: 'cnn',
          title: 'Convolutional Neural Networks (CNN)',
          description: 'Image and Video recognition.',
          content: `### CNN: The "Eyes" of AI
CNNs are specialized neural networks designed to process grid-like data, specifically images.

**Step-by-Step Logic:**
1. **Convolution:** A small "filter" slides over the image to find edges, shapes, and textures.
2. **Pooling:** Squashing the data to make it smaller and focus on the most important features.
3. **Flattening:** Turning the 2D image features into a 1D list of numbers.
4. **Classification:** Passing those numbers through a standard neural network to get the final answer.

**Real-World Example:**
**Google Photos.** When you search for "Dog" in your photos, a CNN is running in the background. It has learned to recognize the "edges" of ears, the "texture" of fur, and the "shape" of a tail to find all your dog photos.`,
          quiz: {
            question: "What type of data are Convolutional Neural Networks (CNNs) primarily designed for?",
            options: ["Tabular data (Excel)", "Image and Video data", "Audio only"],
            correctAnswer: 1,
            explanation: "CNNs are inspired by the visual cortex and are exceptionally good at finding patterns in spatial data like images."
          },
          tasks: [
            { id: 't28', title: 'Convolution Filter', description: 'Research how a 3x3 Sobel filter detects edges in an image.', completed: false }
          ],
          project: {
            title: "The Edge Detector",
            description: "Simulate a convolution operation to detect vertical edges in a simple matrix.",
            code: `import numpy as np

# A 5x5 'Image' with a vertical edge
image = np.array([
    [10, 10, 0, 0, 0],
    [10, 10, 0, 0, 0],
    [10, 10, 0, 0, 0],
    [10, 10, 0, 0, 0],
    [10, 10, 0, 0, 0]
])

# Vertical Edge Filter
filter = np.array([
    [1, 0, -1],
    [1, 0, -1],
    [1, 0, -1]
])

# Simplified 1-step convolution
output = np.sum(image[0:3, 0:3] * filter)
print(f"Convolution Output at (0,0): {output}")`,
            explanation: [
              "We create a tiny image that has a clear vertical boundary between light (10) and dark (0).",
              "We define a 3x3 filter designed to detect vertical edges.",
              "We perform a 'convolution' by multiplying the filter by a patch of the image and summing the result.",
              "The high output value indicates that the filter successfully 'detected' an edge in that patch."
            ]
          },
          completed: false
        },
        {
          id: 'rnn',
          title: 'Recurrent Neural Networks (RNN)',
          description: 'Sequence data and Time series.',
          content: `### RNN: The "Memory" of AI
Standard neural networks treat every input as new. RNNs have a "loop" that allows them to remember what happened just before.

**Step-by-Step Logic:**
1. **Sequences:** Used for data where order matters (e.g., the word "Not" changes the meaning of a sentence).
2. **Hidden State:** A "memory" that gets passed from one step to the next.
3. **Vanishing Gradient:** The main problem with RNNs—they tend to forget things that happened a long time ago.
4. **LSTM/GRU:** Advanced versions of RNNs that have better "long-term memory."

**Real-World Example:**
**Siri & Alexa.** When you speak, the order of your words is critical. An RNN (or a similar sequence model) listens to each word while "remembering" the previous words to understand the full context of your request.`,
          quiz: {
            question: "What is the key feature that allows RNNs to process sequential data like text?",
            options: ["They are very fast", "They have a 'Hidden State' that acts as a memory", "They only look at one word at a time"],
            correctAnswer: 1,
            explanation: "The Hidden State allows information from previous steps in a sequence to persist and influence the current step's prediction."
          },
          tasks: [
            { id: 't29', title: 'LSTM vs GRU', description: 'Research the difference between LSTM and GRU units.', completed: false }
          ],
          project: {
            title: "The Sequence Predictor",
            description: "A simple logic-based simulation of how an RNN maintains a 'Hidden State'.",
            code: `hidden_state = 0
inputs = [1, 2, 3] # A sequence of data

for x in inputs:
    # New State = Old State + Current Input
    hidden_state = hidden_state + x
    print(f"Input: {x}, Memory (Hidden State): {hidden_state}")

print(f"Final Context: {hidden_state}")`,
            explanation: [
              "We start with an empty 'memory' (hidden state).",
              "We process a sequence of numbers one by one.",
              "At each step, we update the memory by adding the new input.",
              "This demonstrates the core idea of RNNs: the output at any step depends on all the inputs that came before it."
            ]
          },
          completed: false
        },
        {
          id: 'transformers',
          title: 'Transformers & Attention',
          description: 'The foundation of modern LLMs.',
          content: `### Transformers: The Revolution
Transformers are the technology behind ChatGPT. They replaced RNNs because they can process entire sentences all at once.

**Step-by-Step Logic:**
1. **Self-Attention:** The model looks at every word in a sentence and decides which other words are most relevant (e.g., in "The bank of the river," it knows "bank" refers to land, not money).
2. **Parallelization:** Unlike RNNs, Transformers can process thousands of words at the same time, making them incredibly fast to train.
3. **Positional Encoding:** Since they process everything at once, they use special "tags" to remember the order of words.

**Real-World Example:**
**Google Translate.** When you translate a long paragraph, Transformers use "Attention" to make sure the grammar and context are correct across the entire text, not just word-by-word.`,
          quiz: {
            question: "What is the core mechanism that allows Transformers to understand context in a sentence?",
            options: ["Recursion", "Self-Attention", "Convolution"],
            correctAnswer: 1,
            explanation: "Self-Attention allows the model to weigh the importance of different words in a sentence relative to each other, regardless of their distance."
          },
          tasks: [
            { id: 't30', title: 'Attention Mechanism', description: 'Watch a video explaining the "Attention is All You Need" paper.', completed: false }
          ],
          project: {
            title: "The Attention Simulator",
            description: "Simulate how 'Self-Attention' weights the importance of words in a sentence.",
            code: `words = ["The", "bank", "of", "the", "river"]
# Simplified attention weights for the word "bank"
weights = [0.1, 0.5, 0.1, 0.1, 0.2] 

for word, weight in zip(words, weights):
    print(f"Word: {word:6} | Attention: {weight:.1f}")`,
            explanation: [
              "We have a sentence where the word 'bank' could be ambiguous.",
              "We define a list of 'Attention Weights' that tell the model which words are most important for understanding 'bank'.",
              "In this case, 'river' gets more attention than 'The', helping the model know we mean a geographical bank.",
              "This is the breakthrough that allows models like ChatGPT to understand complex context."
            ]
          },
          completed: false
        }
      ]
    },
    {
      id: 'advanced',
      title: '9. Advanced Concepts',
      description: 'NLP and Explainable AI.',
      subTopics: [
        {
          id: 'nlp',
          title: 'Natural Language Processing',
          description: 'Tokenization, Embeddings, LLMs.',
          content: `### NLP: Teaching Computers to Read
NLP is the field of AI that focuses on helping computers understand, interpret, and generate human language.

**Step-by-Step Process:**
1. **Tokenization:** Breaking a sentence into individual words or "tokens."
2. **Stop Word Removal:** Deleting common words like "the" or "is" that don't add much meaning.
3. **Embeddings:** Turning words into vectors (lists of numbers) so the computer can do math on them.
4. **LLMs:** Large Language Models (like GPT-4) that have "read" almost the entire internet to learn how humans talk.

**Real-World Example:**
**Customer Support Chatbots.** When you talk to a bot on a website, it uses NLP to "Tokenize" your question, find the "Embeddings" to understand your intent, and then generate a human-like response.`,
          quiz: {
            question: "What is the process of turning words into lists of numbers (vectors) called?",
            options: ["Tokenization", "Embeddings", "Stemming"],
            correctAnswer: 1,
            explanation: "Word Embeddings represent words in a high-dimensional space where words with similar meanings are closer together."
          },
          tasks: [
            { id: 't31', title: 'Tokenize a Sentence', description: 'Use .split() in Python to tokenize a sentence into words.', completed: false }
          ],
          project: {
            title: "The Sentiment Analyzer",
            description: "A simple keyword-based sentiment analysis script.",
            code: `def analyze_sentiment(text):
    positive_words = {"good", "great", "happy", "love"}
    negative_words = {"bad", "sad", "hate", "terrible"}
    
    tokens = set(text.lower().split())
    
    if tokens & positive_words: return "Positive"
    if tokens & negative_words: return "Negative"
    return "Neutral"

print(analyze_sentiment("I love this ML roadmap!"))
print(analyze_sentiment("This is a bad error."))`,
            explanation: [
              "We define sets of words that represent positive and negative emotions.",
              "We 'tokenize' the input text by splitting it into individual words.",
              "We use set intersection to see if any of our keywords appear in the text.",
              "This is a basic form of NLP used to classify the 'mood' of a sentence."
            ]
          },
          completed: false
        },
        {
          id: 'xai',
          title: 'Explainable AI (XAI)',
          description: 'Making models interpretable.',
          content: `### XAI: Opening the Black Box
Many ML models are "Black Boxes"—we know they work, but we don't know *why*. XAI tries to fix this.

**Step-by-Step Goals:**
1. **Transparency:** Being able to explain the logic behind a prediction.
2. **Trust:** If a doctor uses AI to diagnose a patient, they need to know *why* the AI made that choice.
3. **Feature Importance:** Showing which "clues" were the most important for the final answer.
4. **SHAP/LIME:** Popular tools used to explain complex models.

**Real-World Example:**
**Mortgage Applications.** If an AI rejects your home loan, the bank is legally required to explain why. XAI tools can show that the rejection was based on "Debt-to-Income Ratio" and not some hidden bias.`,
          quiz: {
            question: "What is the main goal of Explainable AI (XAI)?",
            options: ["To make models more complex", "To make the 'Black Box' of AI models interpretable and transparent", "To increase model accuracy at any cost"],
            correctAnswer: 1,
            explanation: "XAI focuses on making the decisions of AI models understandable to humans, which is critical for trust and safety."
          },
          tasks: [
            { id: 't32', title: 'Feature Importance', description: 'Research how to get feature_importances_ from a Random Forest in sklearn.', completed: false }
          ],
          project: {
            title: "The Why-O-Meter",
            description: "A script that explains a prediction by showing which feature contributed the most.",
            code: `features = ["Credit Score", "Income", "Age"]
importance = [0.7, 0.2, 0.1] # Learned by the model

# Find the most important feature
top_feature = features[importance.index(max(importance))]

print(f"Prediction: Loan Approved")
print(f"Reason: Your {top_feature} was the strongest factor.")`,
            explanation: [
              "We have a list of features and their 'importance' scores calculated by a model.",
              "We identify the feature with the highest score.",
              "Instead of just saying 'Approved', we provide a human-readable reason.",
              "This is the core of Explainable AI: making the 'Black Box' transparent and trustworthy."
            ]
          },
          completed: false
        }
      ]
    }
  ]
};
