# Use a stable Python image
FROM python:3.9-slim

# Install system dependencies
# We use libgl1 and libglib2.0-0 which are the standard for modern Debian
RUN apt-get update && apt-get install -y \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# Set the working directory
WORKDIR /app

# Copy and install requirements
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy your model and script
COPY . .

# Expose the Hugging Face default port
EXPOSE 7860

# Command to run your app
# Ensure your file is named check.py
CMD ["python", "check.py"]