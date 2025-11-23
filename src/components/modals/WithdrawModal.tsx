import { useState } from 'react';
import { Minus, AlertCircle, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { financeAPI } from '../../utils/api';

interface WithdrawModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  currentBalance: number;
}

export function WithdrawModal({ open, onClose, onSuccess, currentBalance }: WithdrawModalProps) {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleWithdraw = async () => {
    const numAmount = parseInt(amount);
    if (!numAmount || numAmount <= 0) {
      setError('Введите корректную сумму');
      return;
    }

    if (numAmount > currentBalance) {
      setError('Недостаточно средств');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await financeAPI.withdraw(numAmount);
      onSuccess();
      onClose();
      setAmount('');
    } catch (err: any) {
      setError(err.message || 'Ошибка вывода средств');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2" style={{ color: '#0043BF' }}>
            <Minus className="w-5 h-5" />
            Вывод средств
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          <div className="p-4 rounded-lg" style={{ background: '#0043BF15' }}>
            <p className="text-sm text-gray-600 mb-1">Доступно для вывода</p>
            <p className="text-2xl" style={{ color: '#0043BF' }}>
              {currentBalance.toLocaleString('ru-RU')} ₽
            </p>
          </div>

          <div>
            <Label htmlFor="withdraw-amount">Сумма вывода</Label>
            <div className="relative mt-2">
              <Input
                id="withdraw-amount"
                type="number"
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-xl h-14 pr-12"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">₽</span>
            </div>
            <Button
              variant="link"
              onClick={() => setAmount(currentBalance.toString())}
              className="mt-1 px-0 h-auto"
              style={{ color: '#42D2FF' }}
            >
              Вывести всё
            </Button>
          </div>

          <div className="p-4 rounded-lg border border-yellow-200" style={{ background: '#FEF3C7' }}>
            <div className="flex gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
              <div>
                <p className="text-sm text-yellow-800 mb-1">Важно знать</p>
                <p className="text-xs text-yellow-700">
                  При выводе средств процентная ставка может быть пересчитана в зависимости от остатка на счёте.
                </p>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={loading}
            >
              Отмена
            </Button>
            <Button
              onClick={handleWithdraw}
              className="flex-1 text-white"
              style={{ background: '#0043BF' }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                  Загрузка...
                </>
              ) : (
                <>
                  <Minus className="mr-2 w-4 h-4" />
                  Вывести
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
