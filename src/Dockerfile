FROM python:3.11-slim

RUN apt-get update && \
    apt-get clean && rm -rf /var/lib/apt/lists/* /tmp/* /var/tmp/*

RUN useradd -U -m -s /bin/bash sudoku

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN chown -R root:sudoku /app && chmod -R 550 /app

USER sudoku

EXPOSE 5000

CMD ["python", "app.py"]