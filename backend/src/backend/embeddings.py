from sentence_transformers import SentenceTransformer

model = SentenceTransformer("all-MiniLM-L6-v2")

def getEmbedding(text: str) -> list[float]:
    return model.encode(text, normalize_embeddings=True).tolist()

def getEmbeddingsBatch(texts: list[str]) -> list[list[float]]:
    return model.encode(texts, batch_size=64, show_progress_bar=False, normalize_embeddings=True).tolist()
